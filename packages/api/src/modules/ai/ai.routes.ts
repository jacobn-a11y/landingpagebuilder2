/**
 * AI routes: inspiration fetching, page generation, re-prompting.
 */

import { Router, Request, Response } from 'express';
import { requireAuth, requireRole } from '../auth/auth.middleware.js';
import {
  getApiKey,
  fetchUrlAsInspiration,
  generatePage,
  repromptPage,
  type Inspiration,
} from './ai.service.js';
import type { PageContentJson } from '@replica-pages/blocks';

export const aiRouter = Router();

aiRouter.get('/config', requireAuth, async (req: Request, res: Response) => {
  const workspaceId = req.session.workspaceId;
  if (!workspaceId) {
    res.status(401).json({ error: 'No workspace context' });
    return;
  }
  const hasKey = !!(await getApiKey(workspaceId));
  res.json({ hasAnthropicApiKey: hasKey });
});

aiRouter.post(
  '/fetch-url',
  requireAuth,
  requireRole(['Admin', 'Editor']),
  async (req: Request, res: Response) => {
    const { url } = req.body;
    if (typeof url !== 'string' || !url.trim()) {
      res.status(400).json({ error: 'url is required' });
      return;
    }
    try {
      const parsed = new URL(url);
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        res.status(400).json({ error: 'URL must be http or https' });
        return;
      }
    } catch {
      res.status(400).json({ error: 'Invalid URL' });
      return;
    }
    try {
      const result = await fetchUrlAsInspiration(url.trim());
      res.json(result);
    } catch (e) {
      console.error('[ai] fetch-url error:', e);
      res.status(500).json({
        error: e instanceof Error ? e.message : 'Failed to fetch URL',
      });
    }
  }
);

aiRouter.post(
  '/generate',
  requireAuth,
  requireRole(['Admin', 'Editor']),
  async (req: Request, res: Response) => {
    const workspaceId = req.session.workspaceId;
    if (!workspaceId) {
      res.status(401).json({ error: 'No workspace context' });
      return;
    }
    const { inspirations, goalDescription } = req.body;
    if (!Array.isArray(inspirations) || inspirations.length === 0) {
      res.status(400).json({ error: 'At least one inspiration is required' });
      return;
    }
    if (typeof goalDescription !== 'string' || !goalDescription.trim()) {
      res.status(400).json({ error: 'goalDescription is required' });
      return;
    }
    const validInspirations: Inspiration[] = inspirations.map((i: unknown, idx: number) => {
      const insp = i as Record<string, unknown>;
      return {
        id: typeof insp.id === 'string' ? insp.id : `insp_${idx}`,
        type: (insp.type === 'image' ? 'image' : 'url') as 'url' | 'image',
        url: typeof insp.url === 'string' ? insp.url : undefined,
        screenshotBase64: typeof insp.screenshotBase64 === 'string' ? insp.screenshotBase64 : undefined,
        imageBase64: typeof insp.imageBase64 === 'string' ? insp.imageBase64 : undefined,
        extractedHtml: typeof insp.extractedHtml === 'string' ? insp.extractedHtml : undefined,
        annotation: typeof insp.annotation === 'string' ? insp.annotation : undefined,
        title: typeof insp.title === 'string' ? insp.title : undefined,
      };
    });
    try {
      const contentJson = await generatePage(
        workspaceId,
        validInspirations,
        goalDescription.trim()
      );
      res.json({ contentJson });
    } catch (e) {
      console.error('[ai] generate error:', e);
      res.status(500).json({
        error: e instanceof Error ? e.message : 'Generation failed',
      });
    }
  }
);

aiRouter.post(
  '/reprompt',
  requireAuth,
  requireRole(['Admin', 'Editor']),
  async (req: Request, res: Response) => {
    const workspaceId = req.session.workspaceId;
    if (!workspaceId) {
      res.status(401).json({ error: 'No workspace context' });
      return;
    }
    const { contentJson, prompt } = req.body;
    if (!contentJson || typeof contentJson !== 'object') {
      res.status(400).json({ error: 'contentJson is required' });
      return;
    }
    if (typeof prompt !== 'string' || !prompt.trim()) {
      res.status(400).json({ error: 'prompt is required' });
      return;
    }
    try {
      const updated = await repromptPage(
        workspaceId,
        contentJson as PageContentJson,
        prompt.trim()
      );
      res.json({ contentJson: updated });
    } catch (e) {
      console.error('[ai] reprompt error:', e);
      res.status(500).json({
        error: e instanceof Error ? e.message : 'Re-prompt failed',
      });
    }
  }
);
