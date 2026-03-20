"use client";

import { useMemo, type ReactNode } from "react";

import {
  buildDocumentHighlightRanges,
  type DocumentHighlightRange,
} from "@/lib/document/highlight-ranges";
import type { ContractAnalysis } from "@/types/contract";
import { cn } from "@/lib/utils";

export type AnalysisTabValue = "summary" | "red-flags" | "jargon";

type HighlightedDocumentProps = {
  fullText: string;
  redFlags: ContractAnalysis["red_flags"];
  jargon: ContractAnalysis["jargon"];
  setActiveTab: (tab: AnalysisTabValue) => void;
  setFocusedItemId: (id: string | null) => void;
  className?: string;
};

function redFlagHighlightClass(
  risk: ContractAnalysis["red_flags"][number]["risk_level"]
) {
  if (risk === "High") {
    return cn(
      "cursor-pointer rounded-sm px-0.5 underline decoration-wavy decoration-2 underline-offset-2",
      "decoration-red-500 bg-red-500/10 text-red-950 hover:bg-red-500/20",
      "dark:text-red-100 dark:hover:bg-red-500/25"
    );
  }
  return cn(
    "cursor-pointer rounded-sm px-0.5 underline decoration-wavy decoration-2 underline-offset-2",
    "decoration-orange-500 bg-orange-500/10 text-orange-950 hover:bg-orange-500/20",
    "dark:text-orange-100 dark:hover:bg-orange-500/25"
  );
}

function renderHighlightedText(
  text: string,
  ranges: DocumentHighlightRange[],
  setActiveTab: (tab: AnalysisTabValue) => void,
  setFocusedItemId: (id: string | null) => void
) {
  if (ranges.length === 0) {
    return text;
  }

  const nodes: ReactNode[] = [];
  let pos = 0;

  const activate = (tab: AnalysisTabValue, focusId: string) => {
    setActiveTab(tab);
    setFocusedItemId(focusId);
  };

  for (const r of ranges) {
    if (r.start > pos) {
      nodes.push(text.slice(pos, r.start));
    }
    if (r.start < pos) {
      continue;
    }

    const slice = text.slice(r.start, r.end);
    const tab: AnalysisTabValue =
      r.kind === "red-flag" ? "red-flags" : "jargon";

    const spanClass =
      r.kind === "red-flag"
        ? redFlagHighlightClass(r.risk_level ?? "High")
        : "cursor-pointer rounded-sm px-0.5 underline decoration-blue-500 decoration-dashed decoration-2 underline-offset-2 transition-colors hover:bg-muted/60";

    const riskLabel =
      r.kind === "red-flag" ? (r.risk_level ?? "High") : null;

    nodes.push(
      <span
        key={r.key}
        role="button"
        tabIndex={0}
        className={cn(spanClass, "transition-colors")}
        onClick={() => activate(tab, r.focusId)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            activate(tab, r.focusId);
          }
        }}
        title={
          riskLabel
            ? `${riskLabel} risk — jump to explanation`
            : "Jump to definition"
        }
      >
        {slice}
      </span>
    );

    pos = r.end;
  }

  if (pos < text.length) {
    nodes.push(text.slice(pos));
  }

  return nodes;
}

export function HighlightedDocument({
  fullText,
  redFlags,
  jargon,
  setActiveTab,
  setFocusedItemId,
  className,
}: HighlightedDocumentProps) {
  const ranges = useMemo(
    () => buildDocumentHighlightRanges(fullText, redFlags, jargon),
    [fullText, redFlags, jargon]
  );

  return (
    <div
      className={cn(
        "whitespace-pre-wrap text-sm leading-relaxed text-foreground/90",
        className
      )}
    >
      {renderHighlightedText(
        fullText,
        ranges,
        setActiveTab,
        setFocusedItemId
      )}
    </div>
  );
}
