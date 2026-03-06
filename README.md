# Replica Pages AI Landing Page Builder — Product Requirements Document

**Date:** March 6, 2026
**Author:** Product & Engineering
**Version:** 1.0
**Status:** Draft

---

## Table of Contents

1. [Vision & Problem Statement](#1-vision--problem-statement)
2. [Core Workflow — Inspiration-First AI Builder](#2-core-workflow--inspiration-first-ai-builder)
3. [User Personas](#3-user-personas)
4. [System Architecture](#4-system-architecture)
5. [Feature Spec: Inspiration Chat Interface](#5-feature-spec-inspiration-chat-interface)
6. [Feature Spec: AI Generation Engine](#6-feature-spec-ai-generation-engine)
7. [Feature Spec: Visual Editor (Instapage Parity)](#7-feature-spec-visual-editor-instapage-parity)
8. [Feature Spec: Re-Prompting & Iterative Editing](#8-feature-spec-re-prompting--iterative-editing)
9. [Feature Spec: Element Catalog](#9-feature-spec-element-catalog)
10. [Feature Spec: Typography, Color & Style Systems](#10-feature-spec-typography-color--style-systems)
11. [Feature Spec: Page-Level Settings](#11-feature-spec-page-level-settings)
12. [Feature Spec: Responsive & Mobile Editing](#12-feature-spec-responsive--mobile-editing)
13. [Feature Spec: Platform Features](#13-feature-spec-platform-features)
14. [Feature Spec: Claude API Integration](#14-feature-spec-claude-api-integration)
15. [Non-Functional Requirements](#15-non-functional-requirements)
16. [Implementation Phases](#16-implementation-phases)
17. [Success Metrics](#17-success-metrics)
18. [Appendix: Instapage Feature Inventory](#appendix-instapage-feature-inventory)

---

## 1. Vision & Problem Statement

### The Problem

Today's landing page builders fall into two camps:

**Drag-and-drop builders (Instapage, Unbounce, Leadpages)** give marketers pixel-perfect control but require them to start from a blank canvas or rigid template. Building a page that looks like a combination of things you've seen elsewhere means manually recreating each element — a slow, skill-dependent process.

**AI app builders (Lovable, Bolt, v0)** let you describe what you want in natural language and get a working prototype fast, but they produce generic code-based outputs, not conversion-optimized landing pages with forms, A/B testing, analytics, and publishing infrastructure.

Neither lets you do the thing that's most natural: *point at what you like across multiple sources and say "combine these into my page."*

### The Vision

Replica Pages is an AI-powered landing page builder where the core workflow starts with a conversation. You upload screenshots, paste URLs, attach HTML files — your design inspirations from anywhere — and describe what you like about each one. The AI synthesizes those inspirations into a complete, editable landing page. Then you keep talking to refine it, or switch to a full visual editor with every property control a marketer expects.

The key differentiator: **you tell it what you like about different pages, and it integrates those elements together for you.** Not a template. Not a single-source clone. A synthesis of your taste applied to your goals.

### How This Is Different

| Capability | Instapage | Lovable | Replica Pages |
|---|---|---|---|
| Pixel-perfect visual editor | ✅ Full | ❌ Code only | ✅ Full |
| AI generation from prompt | ❌ | ✅ | ✅ |
| Multi-source inspiration synthesis | ❌ | ❌ | ✅ Core workflow |
| Re-promptable iterative editing | ❌ | ✅ | ✅ |
| URL/screenshot/HTML inspiration input | ❌ | ❌ | ✅ |
| "What I like about this" annotations | ❌ | ❌ | ✅ |
| Landing page infrastructure (forms, A/B, analytics) | ✅ | ❌ | ✅ |
| Conversion optimization features | ✅ | ❌ | ✅ |
| BYO API key (Claude) | N/A | No (proprietary) | ✅ |

---

## 2. Core Workflow — Inspiration-First AI Builder

This is the primary user journey and the product's central differentiator. Everything else supports this.

### Phase 1: Inspiration Collection (Chat Interface)

The user opens a new page project and lands in a full-screen chat interface — not an editor, not a template picker. This is where the creative process begins.

**Step 1 — Upload & Describe Inspirations**

The user provides design inspirations through any combination of:

- **URLs** — Paste a link to any webpage. The system fetches it, renders a preview thumbnail, and extracts the HTML/CSS structure. The user then annotates: *"I love the hero section on this one — the big bold headline overlaying the background image, and how the CTA button has a subtle gradient."*
- **Screenshots** — Upload PNG/JPG/WebP images. The system uses Claude's vision to analyze layout, typography, color palette, spacing, and component structure. The user annotates: *"This has the exact form layout I want — two columns, fields on the left, trust badges on the right."*
- **HTML files** — Upload raw .html files (or .mhtml). The system parses the DOM to extract exact structure, styles, fonts, and content patterns. The user annotates: *"Use the footer structure from this one."*
- **Figma links** — Paste a Figma share URL. The system extracts the design via Figma API. The user annotates: *"This is our brand guideline — use these colors and fonts."*

Each inspiration appears as a card in the chat with a visual preview. Below each card, the user writes (or voice-dictates) what they like about it. They can also click regions of the preview to highlight specific areas they're referencing.

**Step 2 — Describe the Goal**

After uploading 1–10+ inspirations, the user describes the page they want:

> "I'm building a landing page for our new AI analytics product. Target audience is VP-level marketing leaders. I want the hero section from Inspiration #1 but with our brand colors from #4. Use the social proof layout from #2 — the logo bar plus the testimonial cards. The form should follow #3's layout but only ask for name, email, and company. Overall tone should be clean and enterprise, not startup-y."

**Step 3 — AI Synthesis & First Draft**

The system sends the inspirations (as images + extracted HTML + user annotations + goal description) to Claude, which generates a complete landing page. The user sees:

- A live, interactive preview of the generated page (right panel)
- The chat continues on the left panel
- A summary of what was synthesized from each inspiration: *"Hero layout adapted from Inspiration #1, color palette from #4, social proof section from #2, form structure from #3"*

### Phase 2: Iterative Re-Prompting (Conversational Editing)

The user stays in the chat to refine. This works exactly like Lovable's re-prompting model but applied to landing pages:

- *"Make the headline bigger and change it to 'Turn Data Into Decisions'"*
- *"The CTA button should be more prominent — make it our brand orange and increase the size"*
- *"Add a pricing comparison table below the testimonials"*
- *"Actually, I found another page I like — [pastes URL] — use the FAQ accordion style from this one"* (new inspirations can be added at any time)
- *"Move the form above the fold"*
- *"This looks too busy. Simplify — remove the logo bar and reduce the testimonials to just two"*

Each prompt produces a visible diff in the preview. The user can undo any change, branch into alternatives ("show me two versions of this hero"), or accept and move on.

### Phase 3: Visual Editor (Fine-Tuning)

When the user is happy with the overall structure and wants pixel-level control, they click "Open in Editor" to enter the full visual editor — an Instapage-grade drag-and-drop canvas with complete property panels for every element. The chat panel remains accessible as a slide-over so they can switch between AI prompting and manual editing at any time.

Changes made in the visual editor are reflected in the AI's understanding, so subsequent prompts account for manual edits.

### Phase 4: Publish

Standard landing page publishing flow: custom domain, UTM tracking, form integration, analytics, A/B testing.

---

## 3. User Personas

### Primary: Marketing Manager (Non-Technical)

**Name:** Sarah
**Role:** Demand gen manager at a B2B SaaS company
**Pain:** Spends 2–4 hours building each landing page in Instapage. Often has a folder of bookmarked pages she likes but can't efficiently translate that taste into her own pages. Relies on a designer for anything beyond template tweaks.
**Goal:** Build a professional landing page in 15 minutes by showing the AI what she likes and describing what she wants.

### Secondary: Growth Marketer (Semi-Technical)

**Name:** Marcus
**Role:** Growth lead running 20+ ad campaigns simultaneously
**Pain:** Needs landing page variants fast — different heroes for different audiences, localized versions, seasonal updates. Current workflow is clone-and-modify in Instapage, which still takes 30+ minutes per variant.
**Goal:** Generate page variants from a single set of inspirations by re-prompting: "Now make a version targeting enterprise buyers" / "Now make a version for the healthcare vertical."

### Tertiary: Agency Designer

**Name:** Priya
**Role:** Runs a digital marketing agency building landing pages for clients
**Pain:** Clients send mood boards, competitor links, and vague briefs. Translating "I want something like these but for our brand" into a real page is the most time-consuming part of client work.
**Goal:** Upload the client's inspiration links and brief, get a first draft in seconds, then fine-tune in the visual editor and present to the client for feedback.

---

## 4. System Architecture

### High-Level Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                        CLIENT (React + Vite + TypeScript)        │
│                                                                  │
│  ┌─────────────┐  ┌──────────────┐  ┌─────────────────────────┐ │
│  │ Chat Panel   │  │ Live Preview │  │ Visual Editor (Canvas)  │ │
│  │             │  │              │  │                         │ │
│  │ Inspiration │  │ Real-time    │  │ Drag & drop, property   │ │
│  │ uploads     │  │ page render  │  │ panels, all element     │ │
│  │ URL inputs  │  │ (iframe)     │  │ controls                │ │
│  │ Annotations │  │              │  │                         │ │
│  │ Re-prompts  │  │ Diff overlay │  │ Freeform canvas mode    │ │
│  └─────────────┘  └──────────────┘  └─────────────────────────┘ │
└──────────────┬───────────────────────────────┬──────────────────┘
               │                               │
               ▼                               ▼
┌──────────────────────────┐    ┌────────────────────────────────┐
│     API SERVER (Node.js) │    │    PAGE RENDERER (SSR/SSG)     │
│                          │    │                                │
│  • Inspiration processor │    │  • HTML/CSS generation         │
│  • URL fetcher + parser  │    │  • Published page serving      │
│  • Screenshot renderer   │    │  • CDN distribution            │
│  • Chat session manager  │    │  • Form submission endpoint    │
│  • Claude API proxy      │    │  • Analytics pixel             │
│  • Page CRUD             │    └────────────────────────────────┘
│  • A/B test engine       │
│  • Form submissions      │
│  • Publishing pipeline   │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│    CLAUDE API (Anthropic) │
│                          │
│  • Vision (screenshots)  │
│  • HTML analysis         │
│  • Page generation       │
│  • Iterative editing     │
│  • Content writing       │
│  User's own API key      │
└──────────────────────────┘
```

### Key Technology Decisions

**Frontend:** React 18 + Vite + TypeScript + Tailwind CSS (same stack as current Replica Pages). Visual editor uses custom canvas with @dnd-kit/core for drag-and-drop.

**AI Backend:** Claude API (Anthropic). Users provide their own API key. The system uses Claude's vision capabilities for screenshot analysis, extended thinking for complex page generation, and streaming for real-time generation feedback.

**Inspiration Processing Pipeline:**
1. **URL input** → Headless browser (Playwright) fetches the page → captures full-page screenshot → extracts clean HTML/CSS → stores both
2. **Screenshot input** → Stored as-is → sent to Claude Vision for layout analysis
3. **HTML file input** → Parsed with DOMParser → cleaned/sanitized → structure extracted
4. **Figma link input** → Figma API extracts design data → rendered as image + structured layout data

**Page Representation:** Pages are stored as a structured JSON document (block tree) that can be rendered to HTML/CSS for preview/publishing and edited by both the AI and the visual editor. This is the single source of truth.

```typescript
interface PageDocument {
  id: string;
  version: number;
  settings: PageSettings;
  blocks: Block[];
  history: ChangeRecord[];
  inspirations: Inspiration[];
  chatHistory: ChatMessage[];
}

interface Block {
  id: string;
  type: BlockType;
  properties: Record<string, any>;
  styles: StyleMap;
  children?: Block[];
  responsiveOverrides?: ResponsiveOverrides;
  aiMetadata?: {
    sourceInspiration?: string;
    generatedBy?: string;
    lastModifiedBy: 'ai' | 'user';
  };
}
```

---

## 5. Feature Spec: Inspiration Chat Interface

### 5.1 Chat Panel Layout

The chat interface is the first screen for a new page project. It occupies the left portion of a split-screen layout (resizable, default 40/60 split with the preview panel).

**REQ-CHAT-001** (P0): Full-height chat panel with message history, input field, and attachment controls.

**REQ-CHAT-002** (P0): Input field supports:
- Text entry (multi-line, Shift+Enter for newlines)
- File attachment button (accepts PNG, JPG, WebP, GIF, HTML, MHTML, PDF)
- URL paste detection (auto-detects URLs in text and offers to fetch them)
- Drag-and-drop anywhere in the chat to upload files
- Voice input button (speech-to-text via Web Speech API or Whisper)

**REQ-CHAT-003** (P0): When a URL is pasted, the system automatically:
1. Fetches the page using a headless browser
2. Captures a full-page screenshot
3. Extracts the HTML structure (cleaned, no scripts)
4. Displays a preview card in the chat showing the screenshot with the URL as title
5. Prompts the user: "What do you like about this page?"

**REQ-CHAT-004** (P0): When an image is uploaded, the system displays it as an expandable thumbnail in the chat and prompts the user to describe what they like about it.

**REQ-CHAT-005** (P1): When an HTML file is uploaded, the system renders it in a sandboxed iframe, captures a screenshot for preview, and extracts the DOM structure.

**REQ-CHAT-006** (P2): Figma link support — when a Figma share URL is pasted, the system fetches the design via the Figma REST API and renders a preview.

### 5.2 Inspiration Cards

Each inspiration (URL, image, HTML file, Figma link) becomes an Inspiration Card in the chat.

**REQ-INSP-001** (P0): Inspiration cards display:
- Thumbnail preview (clickable to expand full-size in a lightbox)
- Source label (URL / uploaded image / HTML file / Figma)
- User annotation text (what they like about it)
- Numbered badge (#1, #2, etc.) for easy reference in prompts
- Delete button to remove from the inspiration set

**REQ-INSP-002** (P1): Click-to-annotate — users can click on a region of the inspiration preview to place a pin/highlight, then type an annotation tied to that specific area. Example: *[clicks on the hero section] "Love this headline treatment — large serif font on a dark background."*

**REQ-INSP-003** (P1): Annotation categories — users can tag what aspect they like:
- Layout / Structure
- Typography / Fonts
- Color palette
- Imagery style
- Specific component (hero, form, nav, footer, testimonials, etc.)
- Overall vibe / tone

**REQ-INSP-004** (P0): All inspirations are persisted with the page project and accessible throughout the editing session. New inspirations can be added at any time, even after the initial generation.

### 5.3 Goal Description

**REQ-GOAL-001** (P0): After at least one inspiration is provided, a "Describe your page" prompt appears. The user writes a free-form description of what they want. This supports:
- Target audience description
- Page purpose (lead gen, product launch, event registration, etc.)
- Tone and style preferences
- Specific content requirements
- References to inspiration numbers ("Use the hero from #1 with colors from #3")

**REQ-GOAL-002** (P1): Smart prompting assistance — if the user's description is vague, the AI asks clarifying questions before generating:
- "What's the primary call-to-action?"
- "What industry is this for?"
- "Should this feel more corporate/enterprise or modern/startup?"
- "Do you have specific copy, or should I generate placeholder text?"

**REQ-GOAL-003** (P2): Goal templates — pre-built starting prompts for common page types:
- Lead generation landing page
- Product launch page
- Event/webinar registration
- Pricing page
- Coming soon / waitlist page
- App download page

### 5.4 Inspiration Processing Pipeline

**REQ-PIPE-001** (P0): URL fetching renders the target page in a headless Chromium browser (Playwright) to capture JavaScript-rendered content, not just static HTML.

**REQ-PIPE-002** (P0): Extracted HTML is sanitized: all `<script>` tags removed, inline event handlers stripped, external resource URLs resolved to absolute paths, tracking pixels removed.

**REQ-PIPE-003** (P1): The system extracts structured metadata from each inspiration:
- Color palette (top 5–8 colors used)
- Font families and sizes used
- Layout structure (sections, columns, grid patterns)
- Component inventory (hero, nav, form, footer, testimonials, etc.)
- Image treatment (overlays, rounded corners, aspect ratios)

**REQ-PIPE-004** (P1): Rate limiting and caching — fetched URLs are cached for 24 hours. Maximum 20 inspirations per project. URL fetch timeout of 30 seconds.

**REQ-PIPE-005** (P2): Competitor detection — if a URL is from a known landing page builder (Instapage, Unbounce, Leadpages, Webflow), the system notes this and adjusts extraction logic for common builder patterns.

---

## 6. Feature Spec: AI Generation Engine

### 6.1 Initial Page Generation

**REQ-GEN-001** (P0): Given 1+ inspirations with annotations and a goal description, generate a complete landing page as a structured block tree (PageDocument JSON).

**REQ-GEN-002** (P0): The generation prompt sent to Claude includes:
1. All inspiration images (as base64 or URLs) for Claude Vision analysis
2. Extracted HTML snippets from URL-sourced inspirations
3. User annotations for each inspiration, tagged by area if applicable
4. The goal description
5. The page document schema so Claude outputs valid JSON
6. System instructions on landing page best practices (conversion optimization, above-the-fold hierarchy, form placement, mobile responsiveness)

**REQ-GEN-003** (P0): Generation produces:
- Complete page structure (header → hero → body sections → CTA → footer)
- Real content (not lorem ipsum) based on the goal description — headlines, subheadlines, body copy, CTA text, form labels
- Styles derived from inspiration analysis — colors, fonts, spacing, layout patterns
- Responsive considerations (mobile breakpoints defined)
- Metadata about which inspiration influenced each section

**REQ-GEN-004** (P0): Streaming generation — the preview panel updates in real-time as blocks are generated, top-to-bottom, so the user sees progress rather than waiting for a complete result.

**REQ-GEN-005** (P1): Generation alternatives — after the initial generation, offer: "Want to see a different take? I can generate an alternative version emphasizing [different aspect]."

**REQ-GEN-006** (P1): Inspiration attribution — each generated block carries metadata about which inspiration(s) influenced it. This is visible in the editor as a subtle badge: "Inspired by #2".

### 6.2 Synthesis Logic

This is the core differentiator. The AI doesn't just clone one page — it synthesizes elements across multiple inspirations based on user guidance.

**REQ-SYN-001** (P0): When a user says "Use the hero from #1 but with colors from #3", the system:
1. Analyzes Inspiration #1's hero section (layout, typography hierarchy, image treatment, CTA placement)
2. Extracts the color palette from Inspiration #3
3. Generates a hero section that follows #1's structural pattern but uses #3's color scheme
4. Adapts content to the user's goal description

**REQ-SYN-002** (P0): When multiple inspirations contribute to the same section (e.g., "I like the testimonials from both #2 and #5"), the system merges them intelligently — e.g., using #2's card layout with #5's star rating display.

**REQ-SYN-003** (P1): When no specific inspiration is referenced for a section, the system infers the best approach from the overall tone set by the inspirations and the goal description.

**REQ-SYN-004** (P1): Style consistency enforcement — even when synthesizing from 5+ very different inspirations, the generated page should feel cohesive. The system establishes a unified color palette, typography scale, and spacing rhythm derived from the weighted average of inspirations (with the user's brand inspiration weighted highest if identified).

### 6.3 Content Generation

**REQ-CONTENT-001** (P0): Headlines and subheadlines are generated to match the goal and audience, not copied from inspirations.

**REQ-CONTENT-002** (P1): Generated copy follows conversion copywriting best practices: benefit-driven headlines, clear value propositions, urgency/social proof elements, action-oriented CTAs.

**REQ-CONTENT-003** (P1): If the user provides their own copy in the goal description or subsequent prompts, it's used verbatim.

**REQ-CONTENT-004** (P2): Tone matching — if the user says "make it sound enterprise" or "casual and friendly," the copy adjusts accordingly.

---

## 7. Feature Spec: Visual Editor (Instapage Parity)

The visual editor must match Instapage's full editing capability. This section references the complete Instapage feature inventory from hands-on testing.

### 7.1 Canvas Model

**REQ-CANVAS-001** (P0): Freeform pixel-perfect canvas — every element has absolute X, Y, Width, Height positioning, matching Instapage's canvas model.

**REQ-CANVAS-002** (P0): Section-based vertical structure — pages are composed of horizontal sections that stack vertically. Within each section, elements are positioned freely on a pixel grid.

**REQ-CANVAS-003** (P0): Grid snapping — elements snap to an alignment grid (configurable: 8px, 16px, or custom). Smart guides appear showing alignment to other elements (center, edge, equal spacing).

**REQ-CANVAS-004** (P1): Ruler and guide system — draggable horizontal and vertical guides, plus ruler markings on top and left edges.

**REQ-CANVAS-005** (P1): Zoom controls — zoom in/out (25%–400%), fit-to-width, fit-to-page. Keyboard shortcuts (Cmd+/Cmd-).

### 7.2 Element Selection & Manipulation

**REQ-SELECT-001** (P0): Click to select any element. Selected element shows resize handles (8 points: corners + midpoints), a bounding box, and the property panel populates.

**REQ-SELECT-002** (P0): Drag to move. Real-time position feedback. Smart guides during drag.

**REQ-SELECT-003** (P0): Resize via handles. Shift+drag to maintain aspect ratio. Alt+drag to resize from center.

**REQ-SELECT-004** (P1): Multi-select via Shift+click or marquee selection (drag on empty canvas area). Group actions: align, distribute, group/ungroup.

**REQ-SELECT-005** (P1): Right-click context menu: Cut, Copy, Paste, Duplicate, Delete, Bring Forward, Send Backward, Lock, Group.

**REQ-SELECT-006** (P1): Keyboard shortcuts: Delete/Backspace to remove, Cmd+D to duplicate, arrow keys to nudge (1px; Shift+arrow for 10px), Cmd+Z/Cmd+Shift+Z for undo/redo.

### 7.3 Layers Panel

**REQ-LAYERS-001** (P0): Layers panel listing all elements in z-order, grouped by section. Each layer shows element type icon, name (editable), visibility toggle (eye icon), lock toggle.

**REQ-LAYERS-002** (P1): Drag to reorder layers (change z-index). Drag between sections to move elements.

**REQ-LAYERS-003** (P1): Nested display for grouped elements and section children.

### 7.4 Add Elements Panel

**REQ-ADD-001** (P0): Sidebar panel with all available element types. Click or drag to add to canvas.

Elements must include all 15 Instapage widget types plus Replica Pages additions:

| # | Element | Priority |
|---|---------|----------|
| 1 | Headline | P0 |
| 2 | Paragraph | P0 |
| 3 | Button | P0 |
| 4 | Image | P0 |
| 5 | Video | P0 |
| 6 | Form | P0 |
| 7 | Box (Rectangle) | P0 |
| 8 | Circle | P1 |
| 9 | Vertical Line | P1 |
| 10 | Horizontal Line / Divider | P1 |
| 11 | Carousel / Slider | P1 |
| 12 | Accordion (FAQ) | P1 |
| 13 | Countdown Timer | P1 |
| 14 | Custom HTML Widget | P1 |
| 15 | Table | P2 |
| 16 | Instablocks (Reusable Saved Blocks) | P1 |
| 17 | Section | P0 |
| 18 | Container / Group | P0 |
| 19 | Grid | P1 |
| 20 | Columns | P1 |
| 21 | Spacer | P1 |
| 22 | Icon | P2 |
| 23 | Social links | P2 |
| 24 | Map embed | P3 |
| 25 | Chat widget embed | P3 |

---

## 8. Feature Spec: Re-Prompting & Iterative Editing

This is the second half of the core differentiator. After the initial AI generation, users can keep talking to refine — exactly like Lovable, but for landing pages.

### 8.1 Conversational Editing

**REQ-REPROMPT-001** (P0): The chat panel remains available at all times, even after switching to the visual editor. It slides in from the left.

**REQ-REPROMPT-002** (P0): Any natural language prompt modifies the live page. Examples of supported prompts:
- Content changes: *"Change the headline to 'Grow Faster With AI'"*
- Style changes: *"Make the hero background darker and the text white"*
- Structural changes: *"Add a testimonials section after the features grid"*
- Element changes: *"Replace the video with an image carousel"*
- Remove: *"Delete the pricing table"*
- Reorder: *"Move the form section above the testimonials"*
- Bulk: *"Make all buttons use our brand orange (#FF6B35)"*

**REQ-REPROMPT-003** (P0): Each re-prompt generates a diff — the preview highlights what changed (green for additions, yellow for modifications, red for removals) for 3 seconds before settling.

**REQ-REPROMPT-004** (P0): Undo per prompt — each AI change is a single undo step. Cmd+Z reverts the entire last prompt's changes, not individual property changes.

**REQ-REPROMPT-005** (P1): New inspirations can be added mid-conversation. *"Actually, I just found this page — [pastes URL] — use the pricing table design from this one."*

**REQ-REPROMPT-006** (P1): Context awareness — the AI knows what elements exist on the current page, their positions, styles, and content. Re-prompts reference the actual page state, including any manual edits made in the visual editor.

**REQ-REPROMPT-007** (P2): Branching — *"Show me two versions of this hero section"* generates two alternatives displayed as tabs. The user picks one or says "I like the headline from A but the image from B."

### 8.2 Selection-Aware Prompting

**REQ-SELPROMPT-001** (P1): If an element is selected in the visual editor, prompts automatically scope to that element. User selects the hero section and types "make this more dramatic" — the AI only modifies the hero.

**REQ-SELPROMPT-002** (P1): Multi-select + prompt applies changes to all selected elements. Select three buttons, type "make these all green with rounded corners."

### 8.3 AI-Assisted Content

**REQ-AICONTENT-001** (P1): Right-click any text element → "Rewrite with AI" opens an inline prompt: "Make it shorter" / "More professional" / "Add urgency" / custom.

**REQ-AICONTENT-002** (P1): Right-click any section → "Generate alternative" creates a variant of that section.

**REQ-AICONTENT-003** (P2): Auto-suggestions — after generating a page, the AI proactively suggests improvements: "Your CTA button is below the fold — want me to add one in the hero?" or "Adding social proof near the form typically increases conversions."

---

## 9. Feature Spec: Element Catalog

Full property specification for each element type, matching Instapage's controls.

### 9.1 Headline

**REQ-HEAD-001** (P0): Inline text editing — double-click to edit. Rich text toolbar appears with:
- Font family (dropdown, 5000+ fonts via Google Fonts, plus custom upload)
- Font size (numeric input + dropdown presets)
- Font weight (Light, Regular, Medium, Semi-Bold, Bold, Extra-Bold, Black)
- Text color (color picker with hex/RGB/HSL input + saved colors)
- Text alignment (Left, Center, Right, Justify)
- Letter spacing (numeric input, px/em)
- Line height (numeric input, px/em/%)
- Text transform (None, Uppercase, Lowercase, Capitalize)
- Text decoration (None, Underline, Strikethrough)
- Text shadow (X offset, Y offset, blur, color)

**REQ-HEAD-002** (P0): Heading level selector (H1–H6) for semantic HTML output.

**REQ-HEAD-003** (P1): Hyperlink support — select text and add link (URL, page anchor, phone, email).

### 9.2 Paragraph

**REQ-PARA-001** (P0): All Headline text properties (REQ-HEAD-001) plus:
- Multi-line text support
- Paragraph spacing (before/after)
- First line indent

**REQ-PARA-002** (P1): Inline formatting — bold, italic, underline, strikethrough on selected text ranges within the paragraph.

**REQ-PARA-003** (P1): Bullet and numbered list mode.

### 9.3 Button

**REQ-BTN-001** (P0): Button text (editable inline) with full text formatting.

**REQ-BTN-002** (P0): Link/action configuration:
- URL (with target: same tab / new tab)
- Scroll to section (anchor link)
- Phone call
- Email
- Form submission trigger
- Custom JavaScript action

**REQ-BTN-003** (P0): Visual properties:
- Background color
- Text color
- Border (width, style, color)
- Border radius (per-corner control)
- Padding (top, right, bottom, left independent)
- Box shadow (X, Y, blur, spread, color)
- Width (auto, fixed px, full-width)
- Height (auto, fixed px)

**REQ-BTN-004** (P1): Hover state — all visual properties configurable separately for hover. Transition duration control.

**REQ-BTN-005** (P1): Icon support — add icon left or right of text (icon library + custom SVG upload). Icon size, color, spacing from text.

### 9.4 Image

**REQ-IMG-001** (P0): Image upload (drag-and-drop or file picker). Accepts PNG, JPG, WebP, SVG, GIF.

**REQ-IMG-002** (P0): Image URL input (paste external image URL).

**REQ-IMG-003** (P0): Alt text field (required for accessibility, shown as warning if empty).

**REQ-IMG-004** (P0): Sizing: Width, Height, with maintain aspect ratio toggle. Fit mode: cover, contain, fill.

**REQ-IMG-005** (P1): Border radius (per-corner). Box shadow. Border (width, style, color). Opacity.

**REQ-IMG-006** (P1): Link wrapper — make image clickable with URL/anchor/lightbox.

**REQ-IMG-007** (P2): Built-in image search (Unsplash/Pexels integration) — search for stock photos without leaving the editor. Instapage offers 33 million images.

**REQ-IMG-008** (P2): Image cropping and basic editing (brightness, contrast, saturation) within the editor.

### 9.5 Video

**REQ-VID-001** (P0): Embed support for YouTube, Vimeo, Wistia, and Loom via URL input.

**REQ-VID-002** (P0): Player controls: Autoplay toggle, Mute toggle, Loop toggle, Controls toggle (show/hide player controls).

**REQ-VID-003** (P1): Custom thumbnail image (uploaded or auto-fetched from video provider).

**REQ-VID-004** (P1): Aspect ratio presets (16:9, 4:3, 1:1, custom).

**REQ-VID-005** (P2): Self-hosted video upload (MP4) with streaming playback.

### 9.6 Form

**REQ-FORM-001** (P0): Form builder with field types:
- Text input (single line)
- Email input (with validation)
- Phone input (with format mask)
- Textarea (multi-line)
- Dropdown / Select
- Radio buttons
- Checkboxes
- Hidden field (for UTM parameters, source tracking)
- File upload
- Date picker

**REQ-FORM-002** (P0): Per-field properties:
- Label text
- Placeholder text
- Required toggle
- Validation rules (min/max length, regex pattern, custom message)
- Default value
- Field width (full, half, third)

**REQ-FORM-003** (P0): Submit button — fully styled (same controls as Button element, REQ-BTN-001–005). Custom submit text.

**REQ-FORM-004** (P0): Thank-you behavior:
- Show inline message (rich text)
- Redirect to URL
- Show/hide specific elements post-submission

**REQ-FORM-005** (P1): Form layout controls:
- Field spacing (gap between fields)
- Label position (above field / inline left / floating label)
- Column layout (1-column, 2-column, mixed)

**REQ-FORM-006** (P1): Multi-step forms — split fields across steps with progress indicator.

**REQ-FORM-007** (P1): Spam protection — honeypot field, reCAPTCHA v3 integration, rate limiting.

**REQ-FORM-008** (P1): Integration — form submissions route to:
- Built-in submission storage (viewable in dashboard)
- Email notification
- Webhook (any URL)
- CRM integrations (Salesforce, HubSpot, Marketo, Pardot)
- Email marketing (Mailchimp, ActiveCampaign, ConvertKit)
- Zapier / Make webhook

**REQ-FORM-009** (P2): Conditional logic — show/hide fields based on other field values.

**REQ-FORM-010** (P2): Pre-fill fields from URL parameters (e.g., ?email=user@example.com auto-fills the email field).

### 9.7 Carousel / Slider

**REQ-CAR-001** (P1): Slide management — add, remove, reorder slides. Each slide contains a free-form canvas where any elements can be placed.

**REQ-CAR-002** (P1): Carousel settings (matching Instapage):
- Auto play toggle + interval (seconds)
- Slide transition time (ms, default 300)
- Loop toggle (restart after last slide)
- Arrows navigation: toggle + position (Inside/Outside) + arrow color
- Dots navigation: toggle + position (Inside/Outside) + selected dot color + unselected dot color

**REQ-CAR-003** (P1): Transition effect: slide, fade, or none.

**REQ-CAR-004** (P2): Responsive slide count — show 1 slide on mobile, 2 on tablet, 3 on desktop.

### 9.8 Box (Rectangle)

**REQ-BOX-001** (P0): A container element with:
- Background color (solid, gradient)
- Background image (with position, size, repeat controls)
- Border (width, style, color — per-side independent)
- Border radius (per-corner)
- Box shadow (multiple shadows)
- Padding (per-side)
- Width, Height (px, %, auto)
- Opacity

**REQ-BOX-002** (P1): Acts as a container — child elements can be placed inside.

### 9.9 Circle

**REQ-CIR-001** (P1): A circle element with size (diameter), fill color, border, shadow, opacity. Implemented as a Box with 50% border-radius and locked aspect ratio.

### 9.10 Vertical Line

**REQ-VL-001** (P1): A vertical line with: height, thickness (px), color, style (solid, dashed, dotted), opacity.

### 9.11 Horizontal Line / Divider

**REQ-HL-001** (P1): A horizontal line with: width, thickness (px), color, style (solid, dashed, dotted), opacity.

### 9.12 Accordion

**REQ-ACC-001** (P1): FAQ-style collapsible sections with:
- Accordion items list (add, remove, reorder)
- Per-item: question text (styled) + answer content (rich text or free-form canvas)
- Expand/collapse behavior (one-at-a-time or independent)
- Default state (all collapsed, first open, all open)
- Toggle icon (chevron, plus/minus, caret — position left/right)
- Transition animation duration

**REQ-ACC-002** (P1): Visual controls: header background color, content background color, border between items, border radius, padding.

### 9.13 Countdown Timer

**REQ-TMR-001** (P1): Timer display showing Days, Hours, Minutes, Seconds (individually toggleable).

**REQ-TMR-002** (P1): Timer modes:
- Fixed date/time target (date picker)
- Evergreen (each visitor sees same countdown from their first visit, using cookie)

**REQ-TMR-003** (P1): Visual controls: digit font, digit color, digit size, label text (customizable: "Days" → "D"), label font/color/size, separator style, background color/image, border, padding.

**REQ-TMR-004** (P2): On-expiry behavior: hide timer, show message, redirect to URL, trigger element visibility.

### 9.14 Custom HTML Widget

**REQ-HTML-001** (P1): Code editor (syntax-highlighted) for HTML, CSS, and JavaScript. Three tabs matching Instapage: HTML, CSS, JS.

**REQ-HTML-002** (P1): Live preview of the custom HTML within the canvas (sandboxed iframe).

**REQ-HTML-003** (P1): XSS protection — HTML is rendered in a sandboxed iframe with restricted permissions. No access to parent page DOM.

### 9.15 Table

**REQ-TBL-001** (P2): Table element with:
- Row/column add/remove
- Cell content (rich text)
- Cell merge/split
- Header row toggle (styled differently)
- Stripe rows toggle (alternating row colors)
- Border controls (all borders, outer only, none)
- Cell padding
- Column width (drag to resize or explicit values)

### 9.16 Reusable Saved Blocks (Instablocks Equivalent)

**REQ-IB-001** (P1): Save any selection of elements as a reusable block. Stored at the account level.

**REQ-IB-002** (P1): Reusable block library — browse, search, preview, and insert saved blocks.

**REQ-IB-003** (P1): Global blocks — changes to the master block propagate to all instances across all pages.

**REQ-IB-004** (P2): Block categories/tags for organization.

---

## 10. Feature Spec: Typography, Color & Style Systems

### 10.1 Typography System

**REQ-TYPO-001** (P0): Page-level default fonts — set default font families for Headline, Paragraph, and Button. All new elements inherit these.

**REQ-TYPO-002** (P0): Google Fonts integration — full library (5000+ fonts) with search and preview.

**REQ-TYPO-003** (P1): Custom font upload — .woff, .woff2, .ttf, .otf files. Font-face registration for use in all elements.

**REQ-TYPO-004** (P1): Font scale system — define a type scale (e.g., 1.250 Major Third) that auto-generates sizes for H1–H6, body, small text.

**REQ-TYPO-005** (P1): AI font suggestions — based on the inspirations provided, suggest font pairings that match the desired aesthetic.

### 10.2 Color System

**REQ-CLR-001** (P0): Color picker with:
- Visual color wheel / gradient area
- Hex input
- RGB input
- HSL input
- Opacity / alpha slider
- Eyedropper tool (pick color from anywhere on screen)

**REQ-CLR-002** (P0): Saved colors palette — save colors at the page level. Pre-populated from inspiration analysis.

**REQ-CLR-003** (P1): Brand color presets — define primary, secondary, accent, background, text colors. Elements reference these tokens so a brand change updates everything.

**REQ-CLR-004** (P1): Gradient builder — linear and radial gradients with multi-stop support, angle control, and presets.

**REQ-CLR-005** (P2): AI palette generation — based on inspirations, generate a cohesive color palette. "Generate a palette that's more muted" / "Make it warmer."

### 10.3 Shared Element Properties

Every element (in addition to its type-specific properties) has these shared controls:

**REQ-SHARED-001** (P0): Position: X, Y (in freeform mode). Anchor point selection.

**REQ-SHARED-002** (P0): Size: Width, Height. Lock aspect ratio toggle. Min/max constraints.

**REQ-SHARED-003** (P0): Margin: Top, Right, Bottom, Left (independent or linked).

**REQ-SHARED-004** (P0): Padding: Top, Right, Bottom, Left (independent or linked).

**REQ-SHARED-005** (P0): Background: Color, Image (with position/size/repeat), Gradient, or None.

**REQ-SHARED-006** (P1): Border: Width, Style (solid/dashed/dotted/none), Color — per side independent. Border radius (per corner).

**REQ-SHARED-007** (P1): Box shadow: X offset, Y offset, Blur radius, Spread radius, Color, Inset toggle. Multiple shadows.

**REQ-SHARED-008** (P1): Opacity (0–100%).

**REQ-SHARED-009** (P1): Z-index (numeric input or layer panel reorder).

**REQ-SHARED-010** (P1): Visibility toggle: visible on Desktop, Tablet, Mobile independently.

**REQ-SHARED-011** (P1): Conditional visibility (show when URL parameter matches condition).

**REQ-SHARED-012** (P1): CSS class name (for custom CSS targeting).

**REQ-SHARED-013** (P2): Animation on scroll (fade in, slide up, zoom in, etc.) with trigger point, duration, delay.

**REQ-SHARED-014** (P1): Copy style / Paste style between elements.

---

## 11. Feature Spec: Page-Level Settings

**REQ-PAGE-001** (P0): Page title and meta description (for SEO).

**REQ-PAGE-002** (P0): Favicon upload.

**REQ-PAGE-003** (P0): Page background: color, image (with position/size/repeat), or gradient.

**REQ-PAGE-004** (P1): Page-wide custom CSS editor.

**REQ-PAGE-005** (P1): Custom code injection — HEAD, BODY (after open), FOOTER (before close). For analytics scripts, conversion pixels, custom JavaScript. Three-tab code editor matching Instapage.

**REQ-PAGE-006** (P1): Sticky header / sticky footer toggles.

**REQ-PAGE-007** (P1): Open Graph metadata — OG title, description, image for social sharing previews.

**REQ-PAGE-008** (P1): Default fonts configuration — Headline font (family + weight), Paragraph font, Button font.

**REQ-PAGE-009** (P2): Page popup — configure a modal/popup with trigger conditions (time delay, exit intent, scroll depth, click).

**REQ-PAGE-010** (P2): Version history — auto-saved versions with ability to preview and restore any prior version.

**REQ-PAGE-011** (P1): Page width configuration — default content width (e.g., 960px, 1080px, 1200px, custom).

---

## 12. Feature Spec: Responsive & Mobile Editing

**REQ-RESP-001** (P0): Responsive preview — toggle between Desktop, Tablet (768px), and Mobile (375px) views.

**REQ-RESP-002** (P0): Per-breakpoint overrides — any property can be set differently per breakpoint. Mobile styles don't affect desktop and vice versa.

**REQ-RESP-003** (P1): Mobile-specific hide/show — toggle element visibility per breakpoint.

**REQ-RESP-004** (P1): Mobile-specific reordering — change element order for mobile without affecting desktop layout.

**REQ-RESP-005** (P1): Mobile text size overrides — separate font sizes for mobile.

**REQ-RESP-006** (P2): AI mobile optimization — "Optimize this page for mobile" prompt auto-adjusts: stacks columns, reduces font sizes, adjusts padding, reorders for mobile UX best practices.

---

## 13. Feature Spec: Platform Features

### 13.1 Publishing

**REQ-PUB-001** (P0): One-click publish to Replica Pages hosted domain.

**REQ-PUB-002** (P0): Custom domain support — CNAME/A record configuration, automatic SSL.

**REQ-PUB-003** (P1): Publish to specific path (e.g., yourdomain.com/landing/campaign-name).

**REQ-PUB-004** (P1): Unpublish / take offline.

**REQ-PUB-005** (P2): Scheduled publishing — set a go-live date/time.

### 13.2 A/B Testing

**REQ-AB-001** (P1): Create page variants (duplicate with modifications).

**REQ-AB-002** (P1): Traffic split configuration (e.g., 50/50, 70/30, custom).

**REQ-AB-003** (P1): Conversion goal definition (form submission, button click, page visit).

**REQ-AB-004** (P2): Statistical significance reporting — show when a variant has reached significance.

**REQ-AB-005** (P2): Auto-winner — optionally auto-promote the winning variant after significance is reached.

### 13.3 Analytics

**REQ-ANALYTICS-001** (P1): Built-in analytics dashboard: page views, unique visitors, conversion rate, form submissions over time.

**REQ-ANALYTICS-002** (P1): UTM parameter capture and reporting.

**REQ-ANALYTICS-003** (P2): Heatmap integration (first-party or third-party via script injection).

**REQ-ANALYTICS-004** (P1): Google Analytics / GTM integration via custom code injection.

### 13.4 Team & Collaboration

**REQ-TEAM-001** (P1): Role-based access — Admin (full access), Editor (edit/publish), Viewer (read-only).

**REQ-TEAM-002** (P2): Real-time collaboration — multiple users editing the same page with presence indicators.

**REQ-TEAM-003** (P2): Comments — click on any element to leave a comment thread (for review workflows).

### 13.5 Templates & Collections

**REQ-TMPL-001** (P1): Save any page as a template. Template library with categories.

**REQ-TMPL-002** (P2): Collections — generate multiple pages from a shared template + data table (CSV/JSON). Instapage's page CMS feature.

**REQ-TMPL-003** (P2): Starter templates — curated set of conversion-optimized templates by industry/use case.

---

## 14. Feature Spec: Claude API Integration

### 14.1 API Key Management

**REQ-API-001** (P0): Settings page with a field to enter an Anthropic API key. Stored encrypted at rest. Never exposed in client-side code.

**REQ-API-002** (P0): API key validation on entry — test call to verify the key works and has sufficient permissions.

**REQ-API-003** (P0): API key is used for all AI features: inspiration analysis, page generation, re-prompting, content rewriting, mobile optimization.

**REQ-API-004** (P1): Usage tracking — show the user how many API tokens they've consumed per page and in total. Approximate cost display.

**REQ-API-005** (P1): Model selection — allow users to choose which Claude model to use:
- Claude Sonnet 4.6 (default — fast, capable)
- Claude Opus 4.6 (premium — highest quality for complex synthesis)
- Claude Haiku 4.5 (economy — for simple re-prompts and content edits)

### 14.2 Prompt Engineering (Internal)

**REQ-PROMPT-001** (P0): System prompt framework that instructs Claude to:
- Output valid PageDocument JSON (not raw HTML)
- Follow landing page conversion best practices
- Respect the user's brand guidelines when provided
- Generate responsive-ready layouts
- Maintain visual consistency across synthesized inspirations
- Provide attribution metadata for which inspiration influenced each section

**REQ-PROMPT-002** (P0): Inspiration context packaging — efficiently pack inspiration data into the Claude context:
- Screenshots sent as images (Claude Vision)
- Extracted HTML sent as text (truncated to relevant sections)
- User annotations sent as structured data
- Current page state sent as the PageDocument JSON

**REQ-PROMPT-003** (P1): Context window management — for large pages with many inspirations, implement intelligent context budgeting:
- Prioritize the most recently discussed sections
- Summarize older conversation history
- Only send relevant portions of the page document for scoped edits

**REQ-PROMPT-004** (P1): Streaming — use Claude's streaming API so the user sees generation progress in real-time rather than waiting for a complete response.

**REQ-PROMPT-005** (P2): Extended thinking — for complex multi-inspiration synthesis, use Claude's extended thinking to let the model reason about how to best combine disparate design approaches before generating the output.

### 14.3 Fallback & Error Handling

**REQ-ERR-001** (P0): If the API key is missing or invalid, AI features are disabled with a clear prompt to add a key in settings. The visual editor remains fully functional without AI.

**REQ-ERR-002** (P0): If a generation fails (API error, rate limit, context too large), display a clear error message with retry option. Offer to simplify the request.

**REQ-ERR-003** (P1): Rate limit handling — if the user's API key hits rate limits, queue requests and show estimated wait time.

**REQ-ERR-004** (P1): Graceful degradation — if Claude returns invalid JSON, attempt to parse/fix it. If unfixable, show the raw output and let the user re-prompt.

---

## 15. Non-Functional Requirements

### 15.1 Performance

**REQ-PERF-001** (P0): Page editor loads in under 3 seconds on a modern connection.

**REQ-PERF-002** (P0): Canvas interactions (drag, resize, select) maintain 60fps. No perceptible lag.

**REQ-PERF-003** (P0): Published pages score 90+ on Google PageSpeed Insights (mobile and desktop).

**REQ-PERF-004** (P1): AI generation (initial page) completes in under 30 seconds for a typical page.

**REQ-PERF-005** (P1): Re-prompt responses (single section edits) complete in under 10 seconds.

### 15.2 Security

**REQ-SEC-001** (P0): API keys encrypted at rest (AES-256) and never sent to the client.

**REQ-SEC-002** (P0): Custom HTML widgets sandboxed in iframes with restricted CSP.

**REQ-SEC-003** (P0): Form submissions protected against XSS and SQL injection.

**REQ-SEC-004** (P1): SOC 2 Type II compliance roadmap.

**REQ-SEC-005** (P1): GDPR compliance — data processing agreements, right to deletion, cookie consent support.

### 15.3 Reliability

**REQ-REL-001** (P0): Auto-save every 30 seconds and on every meaningful change.

**REQ-REL-002** (P0): Offline resilience — if connection drops during editing, changes queue locally and sync when restored.

**REQ-REL-003** (P1): 99.9% uptime SLA for published pages.

### 15.4 Scalability

**REQ-SCALE-001** (P1): Support 10,000+ concurrent editor sessions.

**REQ-SCALE-002** (P1): Published pages served via CDN (CloudFront/Cloudflare) with sub-100ms TTFB globally.

---

## 16. Implementation Phases

### Phase 1: Core Chat + Generation (Weeks 1–6)

Build the minimum viable product centered on the core differentiating workflow.

**Deliverables:**
- Chat interface with URL fetching and screenshot upload
- Inspiration cards with annotations
- Claude API integration (BYO key) with page generation
- Basic page document schema (sections, headings, paragraphs, images, buttons)
- Live preview panel (render generated page in iframe)
- Single re-prompt cycle (edit the page via chat)
- Basic publish (to Replica Pages subdomain)

**Exit Criteria:** A user can paste 3 URLs, describe what they like about each, write a goal, get a generated page, re-prompt it twice, and publish it.

### Phase 2: Visual Editor Foundation (Weeks 7–12)

Add the drag-and-drop visual editor alongside the chat, achieving feature parity for the most-used elements.

**Deliverables:**
- Freeform canvas with X/Y/W/H positioning
- Element selection, drag, resize with smart guides
- Property panels for: Headline, Paragraph, Button, Image, Video, Form, Box, Section
- Layers panel
- Responsive preview (desktop/mobile toggle)
- Undo/redo (works across both AI and manual edits)
- Page settings (background, SEO metadata, custom code injection)
- Color picker + saved colors
- Google Fonts integration

**Exit Criteria:** A user can generate a page via chat, then switch to the visual editor and fine-tune every element's position, style, and content.

### Phase 3: Full Element Catalog + Platform (Weeks 13–18)

Complete the element catalog to full Instapage parity and add platform features.

**Deliverables:**
- Remaining elements: Carousel, Accordion, Timer, Custom HTML, Table, Lines, Circle, Reusable Blocks
- Multi-step forms + integrations (webhook, CRM connectors)
- A/B testing engine
- Analytics dashboard
- Custom domain publishing with SSL
- Version history
- Team roles (Admin, Editor, Viewer)
- Template save/load

**Exit Criteria:** Full Instapage element parity. User can build any page they could build in Instapage, plus generate it via AI.

### Phase 4: Advanced AI + Polish (Weeks 19–24)

Advanced AI features, collaboration, and conversion optimization.

**Deliverables:**
- Click-to-annotate on inspiration images
- Branching ("show me two versions")
- AI mobile optimization ("optimize this for mobile")
- AI content suggestions ("your CTA is below the fold")
- AI font and color palette suggestions from inspirations
- Real-time collaboration (multiplayer editing)
- Comments on elements
- Collections (page CMS from template + data)
- Scheduled publishing
- Heatmap integration

**Exit Criteria:** Product is differentiated from both Instapage (AI generation) and Lovable (landing page infrastructure), with a polished, production-ready experience.

---

## 17. Success Metrics

### Core Metrics

| Metric | Target | Measurement |
|---|---|---|
| Time to first published page | < 15 minutes (from first inspiration to published) | Median across all users |
| Pages generated per user per month | > 4 | Average active users |
| Re-prompt cycles per page | 3–8 (indicates iterative value, not frustration) | Median |
| Editor adoption after generation | > 60% of users open visual editor after AI generation | Conversion rate |
| Inspiration inputs per page | > 2 (validates multi-source workflow) | Median |
| Published page PageSpeed score | > 90 mobile | Automated monitoring |

### Business Metrics

| Metric | Target | Measurement |
|---|---|---|
| Activation rate | > 40% of signups create and publish a page | Cohort analysis |
| Weekly retention | > 50% of active users return each week | DAU/WAU |
| Conversion rate on published pages | Track and benchmark against industry averages | Per-form submission rate |
| NPS | > 50 | Quarterly survey |

---

## Appendix: Instapage Feature Inventory

This inventory was compiled from live, hands-on testing of every element and every property panel in the Instapage builder (app.instapage.com/builder2).

### Instapage Canvas Model
Pixel-perfect freeform positioning. Every element has X, Y, Width, Height controls. Section-based vertical structure. Elements positioned freely within sections.

### Instapage Sidebar Widgets (15 total)
Headline, Paragraph, Image, Video, Button, Form, Carousel, Box, Circle, Vertical Line, Horizontal Line, Accordion, Timer, HTML, Instablocks

### Instapage Property Panels by Element

**Headline:** Font family, font size (px), font weight, text color (swatch), alignment (L/C/R/J), letter spacing, line height, text decoration (underline/strikethrough), text shadow, hyperlink, HTML tag (H1–H6), opacity, action on click (go to URL / anchor / popup / lightbox), position & size (X, Y, W, H), visible on device (desktop/mobile toggles)

**Paragraph:** Same as Headline, plus multi-line editing, inline bold/italic/underline

**Button:** Button text, font controls, text color, background color, border (width/color/style), border radius, padding, box shadow, hover state (separate styling for background, text, border), link/action (URL, anchor, phone, email), icon (left/right + size), width mode (auto/full), position & size, visible on device

**Image:** Upload/URL, alt text, sizing (W/H with aspect lock), border radius, shadow, opacity, link, position & size, visible on device

**Video:** Provider (YouTube/Vimeo/Wistia), URL input, autoplay, mute, loop, controls toggle, custom thumbnail, aspect ratio, position & size, visible on device

**Form:** Field list (add/remove/reorder, types: text/email/phone/textarea/dropdown/radio/checkbox/hidden/file/date), per-field label/placeholder/required/validation, submit button (full styling), thank-you action (message/redirect), field gap, label position, layout columns, multi-step support, integrations (webhook/email/CRM), spam protection, position & size, visible on device

**Carousel:** Slide list (add/remove/reorder), auto play toggle, transition time (ms), loop toggle, arrows nav (toggle + position Inside/Outside + color), dots nav (toggle + position + selected/unselected color), background color, position & size, visible on device

**Box:** Background color/image/gradient, border (per-side), border radius (per-corner), box shadow, padding, opacity, position & size, visible on device

**Circle:** Same as Box with locked aspect ratio and 50% border radius

**Vertical Line:** Height, thickness, color, style (solid/dashed/dotted), opacity, position & size

**Horizontal Line:** Width, thickness, color, style (solid/dashed/dotted), opacity, position & size

**Accordion:** Items list (add/remove/reorder), per-item question + answer, expand behavior (one-at-a-time/independent), default state, toggle icon (type + position), animation duration, header bg, content bg, borders, padding, position & size, visible on device

**Timer:** Target date/time, mode (fixed/evergreen), display units (days/hours/minutes/seconds toggles), digit styling (font/color/size), label styling (text/font/color/size), separator, background, expiry action, position & size, visible on device

**Custom HTML:** Code editor with HTML/CSS/JS tabs, live preview, sandboxed rendering, position & size

### Instapage Page Settings
- Page Background: background image, background color, column color, hide center column
- Default Fonts: Headline font (family + weight), Paragraph font, Button font, "Set up default fonts", "Add fonts"
- Sticky Bar: Sticky Header toggle, Sticky Footer toggle
- HTML/CSS: Modal with 3 tabs (HEAD, BODY, FOOTER), code editor
- JavaScript: Code editor
- Page Popup: Trigger conditions + content
- Version History: Auto-saved versions

---

*This PRD defines the complete product vision for Replica Pages as an AI-powered landing page builder. The core innovation — inspiration-first, multi-source synthesis via a chat interface — is what separates this from both traditional builders (Instapage) and generic AI builders (Lovable). Everything else (the visual editor, platform features, publishing infrastructure) is table stakes that must be built to Instapage-grade quality for the product to be credible in market.*
