# ContractClarity

ContractClarity is an AI-assisted contract analysis app that helps users understand legal documents before signing.

## What It Does

- Uploads contract files and extracts text.
- Runs structured LLM analysis:
  - plain-English summary
  - red flags and risk explanations
  - jargon definitions
- Renders results in an interactive dashboard.
- Generates a downloadable PDF report from analysis state.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind v4 + shadcn-style UI primitives
- Anthropic via `@ai-sdk/anthropic` + `ai`
- PDF generation via `@react-pdf/renderer`

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create local env:

```bash
cp .env.example .env.local
```

3. Set `ANTHROPIC_API_KEY` in `.env.local`.

4. Run dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` - local development
- `npm run build` - production build + type check
- `npm run start` - run production server
- `npm run lint` - lint codebase

## Core User Flow

1. User lands on `/` and uploads a file from the final CTA section.
2. `POST /api/upload` validates and extracts document text.
3. `POST /api/analyze` returns structured `ContractAnalysis`.
4. Payload is saved in `sessionStorage`.
5. User is redirected to `/dashboard`.
6. Dashboard supports PDF download via `@react-pdf/renderer`.

## API

- `POST /api/upload` - accepts `.pdf` and `.txt`, returns `{ text }`
- `POST /api/analyze` - accepts `{ documentText }`, returns structured analysis

## Contributor / Agent Notes

- `PROJECT_STATE.md` contains detailed local project state and handoff context.
- `PROJECT_STATE.md` is intentionally gitignored for local continuity.
