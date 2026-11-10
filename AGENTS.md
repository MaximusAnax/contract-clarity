# Agent notes: ContractClarity

A Next.js 16 App Router app with no database and no auth. The request path is a two-step pipeline:

1. `app/api/upload/route.ts` validates the file (`lib/upload/validate-file.ts`: `.pdf`/`.txt`, 5 MB) and extracts text (`lib/upload/extract-text.ts`, `pdf-parse`).
2. `app/api/analyze/route.ts` calls Claude through the AI SDK `generateObject` with `lib/analysis/contract-analysis-schema.ts`, the prompt in `lib/analysis/contractclarity-system-prompt.ts` and the input cap in `lib/analysis/limits.ts`.

The client stores `{ documentName, documentText, analysis }` in `sessionStorage` (`lib/client/contract-session.ts`), and `/dashboard` renders it.

## Invariants

- The Zod schema in `lib/analysis/contract-analysis-schema.ts` and the `ContractAnalysis` type in `types/contract.ts` must stay in sync. The dashboard, highlighting and PDF report all read that shape.
- Red-flag `original_quote` values must be verbatim. `lib/document/highlight-ranges.ts` locates them in the cleaned document text (`lib/document/clean-extracted-text.ts`).
- Both API routes use `runtime = "nodejs"`, because `pdf-parse` needs Node APIs.
- Secrets come from `.env.local` (`ANTHROPIC_API_KEY`, optional `ANTHROPIC_MODEL`). Never import them into client components.

## Next.js 16

This version has breaking changes compared with older Next.js releases. Check the docs for the installed version (bundled under `node_modules/next/dist/docs/` when present) instead of relying on memory, and heed deprecation warnings.

## Checks

There is no test suite yet. Run `npm run lint` and `npm run build` (the build also type-checks) before you commit.
