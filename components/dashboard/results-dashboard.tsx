"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import { useEffect, useMemo, useState } from "react";

import { AppMark } from "@/components/brand/app-mark";
import {
  HighlightedDocument,
  type AnalysisTabValue,
} from "@/components/document/highlighted-document";
import { PdfReport } from "@/components/pdf-report";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { cleanExtractedText } from "@/lib/document/clean-extracted-text";
import { jargonFocusId, redFlagFocusId } from "@/lib/document/focus-ids";
import type { ContractAnalysis } from "@/types/contract";
import { cn } from "@/lib/utils";
import { Download } from "lucide-react";

function riskStyles(level: ContractAnalysis["red_flags"][number]["risk_level"]) {
  if (level === "High") {
    return {
      border: "border-l-red-600",
      dot: "bg-red-600",
      label: "High risk",
    };
  }
  return {
    border: "border-l-amber-500",
    dot: "bg-amber-500",
    label: "Moderate risk",
  };
}

const FOCUS_RING_CLASS =
  "ring-2 ring-primary bg-primary/5 shadow-sm transition-all duration-500";

type ResultsDashboardProps = {
  documentName: string;
  documentText: string;
  analysis: ContractAnalysis;
};

function isAnalysisTab(value: string): value is AnalysisTabValue {
  return value === "summary" || value === "red-flags" || value === "jargon";
}

export function ResultsDashboard({
  documentName,
  documentText,
  analysis,
}: ResultsDashboardProps) {
  const { summary, red_flags, jargon } = analysis;

  const [activeTab, setActiveTab] = useState<AnalysisTabValue>("summary");
  const [focusedItemId, setFocusedItemId] = useState<string | null>(null);

  const pdfDocument = useMemo(
    () => (
      <PdfReport
        documentName={documentName}
        analysis={analysis}
        generatedAt={new Date()}
      />
    ),
    [documentName, analysis]
  );

  const cleanedDocumentText = useMemo(
    () => cleanExtractedText(documentText),
    [documentText]
  );

  useEffect(() => {
    if (!focusedItemId) return;

    const expectedTab: AnalysisTabValue = focusedItemId.startsWith("red-flag-")
      ? "red-flags"
      : "jargon";

    if (activeTab !== expectedTab) return;

    const t = window.setTimeout(() => {
      document
        .getElementById(focusedItemId)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);

    return () => window.clearTimeout(t);
  }, [focusedItemId, activeTab]);

  return (
    <div className="relative flex h-dvh max-h-dvh flex-col overflow-hidden bg-background">
      <header className="flex h-14 shrink-0 items-center border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex h-full w-full max-w-[1920px] items-center gap-4 px-4 sm:px-6">
          <div className="flex min-w-0 flex-1 justify-start">
            <AppMark />
          </div>
          <div className="min-w-0 flex-[1.5] text-center">
            <p className="truncate text-sm font-medium text-foreground sm:text-base">
              {documentName}
            </p>
            <p className="hidden text-xs text-muted-foreground sm:block">
              Document viewer & analysis
            </p>
          </div>
          <div className="flex min-w-0 flex-1 justify-end">
            <PDFDownloadLink
              document={pdfDocument}
              fileName="ContractClarity_Report.pdf"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "min-w-[158px] gap-1.5 no-underline"
              )}
              title="Download analysis as PDF"
            >
              {({ loading }) => (
                <>
                  <Download className="size-3.5 shrink-0" aria-hidden />
                  {loading ? "Generating PDF…" : "Download Report"}
                </>
              )}
            </PDFDownloadLink>
          </div>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row">
        <section
          className="flex min-h-0 flex-1 flex-col overflow-hidden border-b lg:w-1/2 lg:border-r lg:border-b-0"
          aria-label="Document viewer"
        >
          <div className="shrink-0 border-b bg-muted/30 px-4 py-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Document viewer
            </h2>
          </div>
          <div className="h-full min-h-0 flex-1 overflow-y-auto bg-muted/5 p-4 sm:p-6">
            <HighlightedDocument
              fullText={cleanedDocumentText}
              redFlags={red_flags}
              jargon={jargon}
              setActiveTab={setActiveTab}
              setFocusedItemId={setFocusedItemId}
              className="font-sans selection:bg-primary/20"
            />
          </div>
        </section>

        <section
          className="flex min-h-0 flex-1 flex-col overflow-hidden bg-muted/10 lg:w-1/2"
          aria-label="Analysis"
        >
          <div className="shrink-0 border-b bg-muted/30 px-4 py-2 lg:border-0 lg:bg-transparent lg:px-6 lg:pt-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Analysis engine
            </h2>
          </div>
          <div className="flex h-full min-h-0 flex-1 flex-col overflow-hidden p-4 sm:p-6">
            <Tabs
              value={activeTab}
              onValueChange={(v) => {
                const s = String(v);
                if (isAnalysisTab(s)) {
                  setActiveTab(s);
                  setFocusedItemId(null);
                }
              }}
              className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden"
            >
              <TabsList className="grid h-auto w-full shrink-0 grid-cols-3 gap-1 p-1">
                <TabsTrigger value="summary">Summary</TabsTrigger>
                <TabsTrigger value="red-flags">Red Flags</TabsTrigger>
                <TabsTrigger value="jargon">Jargon</TabsTrigger>
              </TabsList>

              <TabsContent
                value="summary"
                className="min-h-0 flex-1 overflow-y-auto rounded-xl border bg-card p-4 shadow-sm ring-1 ring-foreground/5 data-[hidden]:hidden"
              >
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      The Bottom Line
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {summary.bottom_line}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      Your Obligations
                    </h3>
                    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                      {summary.obligations.map((item, i) => (
                        <li key={`obligation-${i}`} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      Termination Rules
                    </h3>
                    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                      {summary.termination_rules.map((item, i) => (
                        <li key={`termination-${i}`} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </TabsContent>

              <TabsContent
                value="red-flags"
                className="min-h-0 flex-1 space-y-4 overflow-y-auto data-[hidden]:hidden"
              >
                {red_flags.map((flag, index) => {
                  const rs = riskStyles(flag.risk_level);
                  const id = redFlagFocusId(index);
                  const isFocused = focusedItemId === id;
                  return (
                    <Card
                      key={`${flag.title}-${index}`}
                      id={id}
                      className={cn(
                        `border-l-4 ${rs.border}`,
                        isFocused && FOCUS_RING_CLASS
                      )}
                    >
                      <CardHeader className="pb-2">
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-1 size-2.5 shrink-0 rounded-full ${rs.dot}`}
                            title={rs.label}
                            aria-hidden
                          />
                          <div className="min-w-0">
                            <CardTitle>{flag.title}</CardTitle>
                            <CardDescription>
                              {flag.risk_level} risk
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {flag.explanation}
                        </p>
                        <blockquote className="mt-3 border-l-2 border-muted pl-3 text-sm italic text-foreground/80">
                          &ldquo;{flag.original_quote}&rdquo;
                        </blockquote>
                      </CardContent>
                    </Card>
                  );
                })}
              </TabsContent>

              <TabsContent
                value="jargon"
                className="min-h-0 flex-1 overflow-y-auto rounded-xl border bg-card p-4 shadow-sm ring-1 ring-foreground/5 data-[hidden]:hidden"
              >
                <dl className="space-y-5">
                  {jargon.map((entry, i) => {
                    const id = jargonFocusId(i);
                    const isFocused = focusedItemId === id;
                    return (
                      <div
                        key={`${entry.term}-${i}`}
                        id={id}
                        className={cn(
                          "border-b border-border pb-5 last:border-0 last:pb-0",
                          isFocused &&
                            cn(
                              "rounded-lg border-b-0 pb-4 ring-2 ring-primary ring-offset-2 ring-offset-card",
                              "bg-primary/5 px-3 py-3 transition-all duration-500"
                            )
                        )}
                      >
                        <dt className="font-medium text-foreground">
                          {entry.term}
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {entry.definition}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </div>
    </div>
  );
}
