"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import {
  loadContractSession,
  type ContractSessionPayload,
} from "@/lib/client/contract-session";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const ResultsDashboard = dynamic(
  () =>
    import("@/components/dashboard/results-dashboard").then((mod) => ({
      default: mod.ResultsDashboard,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-background px-4">
        <Loader2
          className="size-10 animate-spin text-muted-foreground"
          aria-hidden
        />
        <p className="text-sm text-muted-foreground">Loading dashboard…</p>
      </div>
    ),
  }
);

type ViewState =
  | { status: "loading" }
  | { status: "missing" }
  | { status: "ready"; data: ContractSessionPayload };

export function DashboardFromSession() {
  const [state, setState] = useState<ViewState>({ status: "loading" });
  const [hydrated, setHydrated] = useState(false);

  /* sessionStorage is only available after client mount */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const data = loadContractSession();
    setHydrated(true);
    if (!data) {
      setState({ status: "missing" });
      return;
    }
    setState({ status: "ready", data });
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!hydrated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4">
        <Loader2 className="size-10 animate-spin text-muted-foreground" aria-hidden />
        <p className="text-sm text-muted-foreground">Loading your analysis…</p>
      </div>
    );
  }

  if (state.status === "loading") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4">
        <Loader2 className="size-10 animate-spin text-muted-foreground" aria-hidden />
        <p className="text-sm text-muted-foreground">Loading your analysis…</p>
      </div>
    );
  }

  if (state.status === "missing") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-4 text-center">
        <div className="max-w-md space-y-2">
          <h1 className="text-lg font-semibold text-foreground">
            No contract loaded
          </h1>
          <p className="text-sm text-muted-foreground">
            Upload a PDF or text file from the home page to run analysis and
            open this dashboard.
          </p>
        </div>
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "default", size: "default" }))}
        >
          Back to upload
        </Link>
      </div>
    );
  }

  const { documentName, documentText, analysis } = state.data;

  return (
    <ResultsDashboard
      documentName={documentName}
      documentText={documentText}
      analysis={analysis}
    />
  );
}
