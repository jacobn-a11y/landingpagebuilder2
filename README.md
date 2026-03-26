# File Upload & Form Mapper

Upload HTML, images, SVGs, JavaScript, MHTML, and other static files. The application auto-detects forms in uploaded HTML and maps them to a canonical field structure, with configurable routing (webhook, email, or local storage) and basic SEO settings.

## Features

- **File Upload** — Drag-and-drop or browse to upload HTML, CSS, JS, SVG, images, fonts, MHTML, and more
- **Form Detection** — Automatically parses uploaded HTML files to find `<form>` elements and extracts field names, types, labels, and validation
- **Form Routing** — Route detected form submissions to webhooks, email addresses, or local storage
- **SEO Settings** — Page title, canonical URL, keywords, meta description, favicon upload, and schema markup (upload JSON-LD or paste directly)
- **No Editor** — This is not a page builder. Upload your files as-is.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Cheerio (HTML form parsing)
