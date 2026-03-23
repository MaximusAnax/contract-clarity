import { createAnthropic } from "@ai-sdk/anthropic";
import { generateObject } from "ai";
import { NextResponse } from "next/server";

import { contractAnalysisSchema } from "@/lib/analysis/contract-analysis-schema";
import { CONTRACTCLARITY_SYSTEM_PROMPT } from "@/lib/analysis/contractclarity-system-prompt";
import { MAX_ANALYSIS_DOCUMENT_CHARS } from "@/lib/analysis/limits";

export const runtime = "nodejs";

const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

/** Override via ANTHROPIC_MODEL in .env.local if needed (e.g. claude-3-5-sonnet-20241022). */
const CLAUDE_MODEL =
  process.env.ANTHROPIC_MODEL?.trim() || "claude-sonnet-4-20250514";

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY?.trim()) {
    return NextResponse.json(
      {
        error:
          "Anthropic API key is not configured. Add ANTHROPIC_API_KEY to your environment (.env.local).",
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const raw =
    body &&
    typeof body === "object" &&
    "documentText" in body &&
    typeof (body as { documentText: unknown }).documentText === "string"
      ? (body as { documentText: string }).documentText
      : null;

  const documentText = raw?.trim() ?? "";

  if (!documentText) {
    return NextResponse.json(
      { error: "documentText is required and cannot be empty." },
      { status: 400 }
    );
  }

  if (documentText.length > MAX_ANALYSIS_DOCUMENT_CHARS) {
    return NextResponse.json(
      {
        error: `This document is too long to analyze (${documentText.length.toLocaleString()} characters). Maximum for this MVP is ${MAX_ANALYSIS_DOCUMENT_CHARS.toLocaleString()} characters. Try a shorter file or an excerpt.`,
      },
      { status: 413 }
    );
  }

  try {
    const { object } = await generateObject({
      model: anthropic(CLAUDE_MODEL),
      schema: contractAnalysisSchema,
      schemaName: "ContractAnalysis",
      schemaDescription:
        "Structured contract summary, red flags, and jargon for the ContractClarity dashboard.",
      system: CONTRACTCLARITY_SYSTEM_PROMPT,
      prompt: `Analyze the following contract text:\n\n${documentText}`,
      maxOutputTokens: 4096,
      temperature: 0.2,
    });

    return NextResponse.json(object);
  } catch (err) {
    console.error("[api/analyze]", err);
    const msg = err instanceof Error ? err.message : "";

    if (
      /context|token|length|maximum|too long|exceed/i.test(msg) ||
      /context_length/i.test(msg)
    ) {
      return NextResponse.json(
        {
          error:
            "The model could not process this document within its limits. Try a shorter excerpt.",
        },
        { status: 413 }
      );
    }

    return NextResponse.json(
      {
        error:
          "Analysis failed. The model may be unavailable or the document could not be parsed. Try again.",
      },
      { status: 502 }
    );
  }
}
