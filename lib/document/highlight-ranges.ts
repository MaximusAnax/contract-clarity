import type { ContractAnalysis } from "@/types/contract";

import { jargonFocusId, redFlagFocusId } from "@/lib/document/focus-ids";

export type HighlightKind = "red-flag" | "jargon";

export type DocumentHighlightRange = {
  start: number;
  end: number;
  kind: HighlightKind;
  /** Stable key for React */
  key: string;
  /** DOM id of the matching analysis block (e.g. red-flag-0) */
  focusId: string;
  /** Set when `kind` is `"red-flag"` */
  risk_level?: ContractAnalysis["red_flags"][number]["risk_level"];
};

function escapeRegexChars(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Finds needle in haystack allowing flexible whitespace between words (PDF extraction gaps).
 * Tries exact substring first, then a \s+ join of words. Case-sensitive, then case-insensitive fallback.
 */
export function findFlexibleSpans(
  haystack: string,
  needle: string
): Array<{ start: number; end: number }> {
  const trimmed = needle.trim();
  if (!trimmed) return [];

  const out: Array<{ start: number; end: number }> = [];

  const pushAll = (re: RegExp) => {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    const copy = new RegExp(re.source, re.flags.includes("g") ? re.flags : `${re.flags}g`);
    while ((m = copy.exec(haystack)) !== null) {
      out.push({ start: m.index, end: m.index + m[0].length });
    }
  };

  let idx = 0;
  while ((idx = haystack.indexOf(trimmed, idx)) !== -1) {
    out.push({ start: idx, end: idx + trimmed.length });
    idx += 1;
  }
  if (out.length > 0) return out;

  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const pattern = words.map(escapeRegexChars).join("\\s+");

  pushAll(new RegExp(pattern, "g"));
  if (out.length > 0) return out;

  pushAll(new RegExp(pattern, "gi"));
  return out;
}

function overlaps(
  a: { start: number; end: number },
  b: { start: number; end: number }
): boolean {
  return !(a.end <= b.start || a.start >= b.end);
}

const kindPriority: Record<HighlightKind, number> = {
  "red-flag": 2,
  jargon: 1,
};

/**
 * Red-flag quotes win over jargon when intervals overlap.
 */
export function buildDocumentHighlightRanges(
  fullText: string,
  redFlags: ContractAnalysis["red_flags"],
  jargon: ContractAnalysis["jargon"]
): DocumentHighlightRange[] {
  const candidates: DocumentHighlightRange[] = [];

  redFlags.forEach((flag, i) => {
    const spans = findFlexibleSpans(fullText, flag.original_quote);
    spans.forEach((span, j) => {
      candidates.push({
        ...span,
        kind: "red-flag",
        risk_level: flag.risk_level,
        focusId: redFlagFocusId(i),
        key: `rf-${i}-${j}-${span.start}`,
      });
    });
  });

  jargon.forEach((entry, i) => {
    const spans = findFlexibleSpans(fullText, entry.term);
    spans.forEach((span, j) => {
      candidates.push({
        ...span,
        kind: "jargon",
        focusId: jargonFocusId(i),
        key: `jg-${i}-${j}-${span.start}`,
      });
    });
  });

  const riskRank = (
    r: ContractAnalysis["red_flags"][number]["risk_level"] | undefined
  ) => (r === "High" ? 1 : 0);

  candidates.sort((a, b) => {
    const p = kindPriority[b.kind] - kindPriority[a.kind];
    if (p !== 0) return p;
    if (a.kind === "red-flag" && b.kind === "red-flag") {
      const rd = riskRank(b.risk_level) - riskRank(a.risk_level);
      if (rd !== 0) return rd;
    }
    if (a.start !== b.start) return a.start - b.start;
    return b.end - b.start - (a.end - a.start);
  });

  const accepted: DocumentHighlightRange[] = [];
  for (const c of candidates) {
    const conflict = accepted.some((a) => overlaps(a, c));
    if (!conflict) accepted.push(c);
  }

  accepted.sort((a, b) => a.start - b.start);
  return accepted;
}
