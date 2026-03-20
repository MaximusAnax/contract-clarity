"use client";

import { FileText, Loader2, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useRef, useState } from "react";

import { saveContractSession } from "@/lib/client/contract-session";
import type { ContractAnalysis } from "@/types/contract";
import { MAX_UPLOAD_BYTES } from "@/lib/upload/validate-file";
import { cn } from "@/lib/utils";

const ACCEPT = ".pdf,.txt,application/pdf,text/plain";

type Phase = "idle" | "extracting" | "analyzing" | "formatting";

const PHASE_COPY: Record<Exclude<Phase, "idle">, { title: string; subtitle: string }> =
  {
    extracting: {
      title: "Extracting text…",
      subtitle: "Uploading and parsing your document securely.",
    },
    analyzing: {
      title: "Analyzing clauses…",
      subtitle: "Our AI is reading obligations, risks, and key terms.",
    },
    formatting: {
      title: "Formatting results…",
      subtitle: "Preparing your dashboard.",
    },
  };

export function ContractUploadDropzone() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [isDragActive, setIsDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const busy = phase !== "idle";

  const uploadFile = useCallback(
    async (file: File) => {
      setError(null);
      setPhase("extracting");

      let documentText: string;

      try {
        const body = new FormData();
        body.set("file", file);

        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body,
        });

        const uploadData = (await uploadRes.json()) as {
          text?: string;
          error?: string;
        };

        if (!uploadRes.ok) {
          throw new Error(uploadData.error || `Upload failed (${uploadRes.status})`);
        }

        if (typeof uploadData.text !== "string") {
          throw new Error("Invalid response from upload.");
        }

        documentText = uploadData.text;
      } catch (e) {
        const message =
          e instanceof Error ? e.message : "Something went wrong. Try again.";
        setError(message);
        setPhase("idle");
        return;
      }

      setPhase("analyzing");

      try {
        const analyzeRes = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ documentText }),
        });

        const analyzeData = (await analyzeRes.json()) as {
          error?: string;
        } & Partial<ContractAnalysis>;

        if (!analyzeRes.ok) {
          throw new Error(
            analyzeData.error || `Analysis failed (${analyzeRes.status})`
          );
        }

        if (
          !analyzeData.summary ||
          !Array.isArray(analyzeData.red_flags) ||
          !Array.isArray(analyzeData.jargon)
        ) {
          throw new Error("Invalid analysis response from server.");
        }

        const analysis = analyzeData as ContractAnalysis;

        setPhase("formatting");
        await new Promise((r) => window.setTimeout(r, 350));

        saveContractSession({
          documentName: file.name,
          documentText,
          analysis,
          savedAt: Date.now(),
        });

        router.push("/dashboard");
      } catch (e) {
        const message =
          e instanceof Error ? e.message : "Something went wrong. Try again.";
        setError(message);
        setPhase("idle");
      }
    },
    [router]
  );

  const onFileInput = useCallback(
    (list: FileList | null) => {
      const file = list?.[0];
      if (file) void uploadFile(file);
    },
    [uploadFile]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragActive(false);
      if (busy) return;
      onFileInput(e.dataTransfer.files);
    },
    [busy, onFileInput]
  );

  const maxMb = MAX_UPLOAD_BYTES / (1024 * 1024);
  const phaseCopy = phase === "idle" ? null : PHASE_COPY[phase];

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div
        role="button"
        tabIndex={0}
        aria-busy={busy}
        aria-label="Upload a PDF or text contract"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (!busy) inputRef.current?.click();
          }
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          if (!busy) setIsDragActive(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setIsDragActive(false);
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = busy ? "none" : "copy";
        }}
        onDrop={onDrop}
        onClick={() => {
          if (!busy) inputRef.current?.click();
        }}
        className={cn(
          "relative flex min-h-[280px] w-full cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed px-8 py-12 text-center shadow-sm ring-1 ring-foreground/5 transition-colors",
          isDragActive && !busy
            ? "border-primary bg-primary/5"
            : "border-border bg-card/50",
          busy && "pointer-events-none cursor-wait opacity-90"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT}
          className="sr-only"
          disabled={busy}
          onChange={(e) => {
            onFileInput(e.target.files);
            e.target.value = "";
          }}
        />

        {busy && phaseCopy ? (
          <>
            <span className="flex size-14 items-center justify-center rounded-full bg-muted text-primary">
              <Loader2 className="size-7 animate-spin" aria-hidden />
            </span>
            <div className="space-y-2">
              <p className="text-lg font-medium text-foreground">
                {phaseCopy.title}
              </p>
              <p className="text-sm text-muted-foreground">
                {phaseCopy.subtitle}
              </p>
            </div>
          </>
        ) : (
          <>
            <span className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Upload className="size-7" aria-hidden />
            </span>
            <div className="space-y-2">
              <p className="text-lg font-medium text-foreground">
                Drag and drop your contract
              </p>
              <p className="text-sm text-muted-foreground">
                PDF or TXT — up to {maxMb} MB
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border bg-background px-4 py-1.5 text-xs font-medium text-muted-foreground">
              <FileText className="size-3.5" aria-hidden />
              or click to browse
            </span>
          </>
        )}
      </div>

      {error ? (
        <p className="text-center text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
