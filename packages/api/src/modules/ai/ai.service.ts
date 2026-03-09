/**
 * AI service: Claude API for page generation and re-prompting.
 * Uses workspace's BYO Anthropic API key.
 */

import Anthropic from '@anthropic-ai/sdk';
import puppeteer from 'puppeteer';
import { prisma } from '../../shared/db.js';
import { decryptOrFallback } from '../../shared/crypto.js';
import { sanitizeCustomHtml } from '../../lib/sanitize-html.js';
import type { PageContentJson, BaseBlock } from '@replica-pages/blocks';

const MODEL = 'claude-sonnet-4-20250514';

export async function getApiKey(workspaceId: string): Promise<string | null> {
  const ws = await prisma.workspace.findUnique({
    where: { id: workspaceId },
    select: { anthropicApiKeyEncrypted: true },
  });
  if (!ws?.anthropicApiKeyEncrypted) return null;
  try {
    return decryptOrFallback(ws.anthropicApiKeyEncrypted);
  } catch {
    return null;
  }
}

export interface FetchUrlResult {
  screenshotBase64: string;
  extractedHtml: string;
  title?: string;
}

export async function fetchUrlAsInspiration(url: string): Promise<FetchUrlResult> {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 800 });
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
    const screenshot = await page.screenshot({ type: 'png', fullPage: false });
    const html = await page.content();
    const title = await page.title();
    await browser.close();

    const cleaned = sanitizeCustomHtml(html);
    const extracted = cleaned
      .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '')
      .replace(/\s+on\w+\s*=\s*["'][^"']*["']/gi, '')
      .slice(0, 15000);

    const screenshotB64 =
      Buffer.isBuffer(screenshot) ? screenshot.toString('base64') : String(screenshot);
    return {
      screenshotBase64: screenshotB64,
      extractedHtml: extracted,
      title: title || undefined,
    };
  } finally {
    await browser.close();
  }
}

export interface Inspiration {
  id: string;
  type: 'url' | 'image';
  url?: string;
  screenshotBase64?: string;
  imageBase64?: string;
  extractedHtml?: string;
  annotation?: string;
  title?: string;
}

const BLOCK_SCHEMA = `
Page content is a JSON object: { root: string, blocks: Record<string, Block> }
- root: id of the top-level container block
- blocks: map of blockId -> Block
- Block: { id: string, type: BlockType, children?: string[], props?: Record<string, unknown> }
- BlockType: section | container | grid | columns | stack | text | image | button | divider | spacer | video | shapeRectangle | shapeCircle | hero | features | testimonials | faq | logos | form | customHtml
- section: full-width vertical section
- container: max-width content wrapper
- text: props { content: string }
- image: props { src: string, alt?: string }
- button: props { text: string, href?: string }
- hero: pattern block, children [headline, subheadline?, cta?, image?]
- features: grid of feature blocks
- testimonials: testimonial cards
- faq: accordion items
- logos: logo bar
`;

export async function generatePage(
  workspaceId: string,
  inspirations: Inspiration[],
  goalDescription: string
): Promise<PageContentJson> {
  const apiKey = await getApiKey(workspaceId);
  if (!apiKey) {
    throw new Error('No Anthropic API key configured. Add one in Settings.');
  }

  const anthropic = new Anthropic({ apiKey });

  const imageParts: Anthropic.MessageParam['content'] = [];
  for (let i = 0; i < inspirations.length; i++) {
    const insp = inspirations[i];
    const b64 = insp.screenshotBase64 ?? insp.imageBase64;
    if (b64) {
      imageParts.push({
        type: 'image',
        source: {
          type: 'base64',
          media_type: 'image/png',
          data: b64,
        },
      });
      imageParts.push({
        type: 'text',
        text: `[Inspiration #${i + 1}${insp.annotation ? ` - User says: "${insp.annotation}"` : ''}${insp.extractedHtml ? ` - Extracted HTML snippet (first 2000 chars): ${insp.extractedHtml.slice(0, 2000)}` : ''}]`,
      });
    }
  }

  const systemPrompt = `You are an expert landing page designer. Generate a complete landing page as valid JSON.

${BLOCK_SCHEMA}

Rules:
- Output ONLY valid JSON, no markdown or explanation
- Use real, compelling copy based on the goal - no lorem ipsum
- Create a conversion-optimized structure: hero, value prop, features/testimonials, CTA, footer
- Each block needs a unique id like "b_1", "b_2"
- section and container can have children
- Keep it clean and professional`;

  const userContent: Anthropic.MessageParam['content'] = [
    ...imageParts,
    {
      type: 'text' as const,
      text: `Goal: ${goalDescription}

Generate a complete landing page JSON. Output ONLY the JSON object, no other text.`,
    },
  ];

  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 8192,
    system: systemPrompt,
    messages: [{ role: 'user', content: userContent }],
  });

  const textBlock = response.content.find((c) => c.type === 'text');
  const text = textBlock && 'text' in textBlock ? textBlock.text : '';
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  const jsonStr = jsonMatch ? jsonMatch[0] : text;
  const parsed = JSON.parse(jsonStr) as PageContentJson;

  return normalizeContentJson(parsed);
}

export async function repromptPage(
  workspaceId: string,
  currentContent: PageContentJson,
  prompt: string
): Promise<PageContentJson> {
  const apiKey = await getApiKey(workspaceId);
  if (!apiKey) {
    throw new Error('No Anthropic API key configured. Add one in Settings.');
  }

  const anthropic = new Anthropic({ apiKey });

  const systemPrompt = `You are an expert landing page editor. Modify the page JSON based on the user's request.

${BLOCK_SCHEMA}

Rules:
- Output ONLY valid JSON, no markdown or explanation
- Preserve block IDs when possible
- Make minimal changes to satisfy the request
- Keep the same structure unless asked to change it`;

  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 8192,
    system: systemPrompt,
    messages: [
      {
        role: 'user',
        content: `Current page JSON:
\`\`\`json
${JSON.stringify(currentContent)}
\`\`\`

User request: ${prompt}

Return the modified page JSON. Output ONLY the JSON object.`,
      },
    ],
  });

  const textBlock = response.content.find((c) => c.type === 'text');
  const text = textBlock && 'text' in textBlock ? textBlock.text : '';
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  const jsonStr = jsonMatch ? jsonMatch[0] : text;
  const parsed = JSON.parse(jsonStr) as PageContentJson;

  return normalizeContentJson(parsed);
}

function normalizeContentJson(doc: PageContentJson): PageContentJson {
  const blocks: Record<string, BaseBlock> = {};
  for (const [id, block] of Object.entries(doc.blocks || {})) {
    blocks[id] = {
      id,
      type: (block as BaseBlock).type,
      children: (block as BaseBlock).children,
      props: (block as BaseBlock).props,
    };
  }
  return {
    root: doc.root || Object.keys(blocks)[0] || '',
    blocks,
  };
}
