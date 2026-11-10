# ContractClarity

ContractClarity reads a contract and turns it into a plain-English summary, a list of risky clauses, and definitions for the legal jargon, each linked back to the exact text in the document.

## What it does

- Uploads a `.pdf` or `.txt` contract (up to 5 MB) and extracts its text on the server.
- Runs one structured LLM call (Claude through the Vercel AI SDK's `generateObject`) against a Zod schema, which returns:
  - a **summary**: a one-line bottom line, your obligations and the termination rules
  - **red flags**: each rated `High` or `Moderate`, with the exact quote and an explanation
  - **jargon**: 2 to 5 legal terms with everyday definitions
- Shows the results in a dashboard with the full document next to the analysis tabs. Red-flag quotes and jargon terms are highlighted in the document, and clicking a highlight jumps to the matching item.
- Generates a downloadable PDF report in the browser with `@react-pdf/renderer`.

## Flow

```mermaid
sequenceDiagram
  participant U as User
  participant L as Landing page (/)
  participant Up as POST /api/upload
  participant An as POST /api/analyze
  participant C as Claude (AI SDK generateObject)
  participant D as Dashboard (/dashboard)

  U->>L: drop .pdf or .txt
  L->>Up: multipart file
  Up->>Up: validate size + type, extract text (pdf-parse)
  Up-->>L: { text }
  L->>An: { documentText }
  An->>An: reject empty or over 80,000 chars
  An->>C: system prompt + text, Zod schema
  C-->>An: ContractAnalysis JSON
  An-->>L: analysis
  L->>L: save to sessionStorage
  L->>D: redirect
  D->>D: highlight quotes and terms, tabs, PDF export
```

## Tech stack

- Next.js 16 (App Router, Node.js runtime for the API routes), React 19, TypeScript
- Tailwind CSS v4 + shadcn-style UI primitives (Base UI), Framer Motion
- Vercel AI SDK (`ai`) + `@ai-sdk/anthropic`. The default model is `claude-sonnet-4-20250514`, and `ANTHROPIC_MODEL` overrides it.
- Zod for the analysis schema
- `pdf-parse` for text extraction, `@react-pdf/renderer` for the report

## Quickstart

Prerequisites: Node.js 20.16+ or 22.3+ (the engine ranges of `pdf-parse` and Next.js 16), npm and an Anthropic API key.

```bash
npm install
cp .env.example .env.local     # then set ANTHROPIC_API_KEY
npm run dev                    # http://localhost:3000
```

To try it, upload `sample-rent-agreement.pdf` from the repo root.

| Variable | Required | Purpose |
|----------|----------|---------|
| `ANTHROPIC_API_KEY` | Yes | Without it, `/api/analyze` returns 503 |
| `ANTHROPIC_MODEL` | No | Overrides the default Claude model |

### Scripts

- `npm run dev`: local development
- `npm run build`: production build and type check
- `npm run start`: run the production server
- `npm run lint`: ESLint

## API

| Method | Path | Request | Response |
|--------|------|---------|----------|
| `POST` | `/api/upload` | `multipart/form-data` with a `file` field (`.pdf` or `.txt`, ≤ 5 MB) | `{ text }`. Errors: 400 (bad type), 413 (too large), 422 (unreadable PDF) |
| `POST` | `/api/analyze` | `{ documentText }` (≤ 80,000 characters) | `ContractAnalysis` JSON. Errors: 400, 413 (too long), 502 (model failure), 503 (no API key) |

## Project structure

```
app/
  page.tsx                 landing page with upload
  dashboard/page.tsx       results view
  api/upload/route.ts      file validation + text extraction
  api/analyze/route.ts     Claude structured analysis
components/
  landing/                 landing sections, upload dropzone
  dashboard/               session loader, results dashboard (tabs)
  document/                highlighted document view
  pdf-report.tsx           downloadable PDF report
lib/
  analysis/                Zod schema, system prompt, input limits
  upload/                  file validation, PDF/TXT extraction
  document/                text cleanup, quote/term highlight matching
  client/                  sessionStorage persistence
  mockData.ts              sample lease text + analysis fixture (not imported by the app)
types/contract.ts          ContractAnalysis type
sample-rent-agreement.pdf  sample input
```

## Status and limitations

This is a working MVP:

- **Nothing is persisted.** There are no accounts and no database. Results live in `sessionStorage` and disappear when the tab closes.
- **Input is limited to text-based PDFs and `.txt`.** There is no OCR, so a scanned PDF without a text layer returns little or no text. DOCX is not supported.
- **Long contracts are rejected, not chunked.** Each document gets a single model call, capped at 80,000 characters of input.
- **Highlights depend on exact quotes.** Matching tolerates whitespace differences from PDF extraction, but a paraphrased quote will not be highlighted.
- **The API routes are unprotected.** They have no auth or rate limiting, so add both before any public deployment.
- **There are no automated tests yet.**
- **It is not legal advice.** The app and the PDF report both say so.

## License

[MIT](LICENSE)
