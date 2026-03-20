"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  FileDown,
  Home,
  Languages,
  LayoutDashboard,
  ListChecks,
  Rocket,
  ScanSearch,
  ShieldAlert,
  Upload,
} from "lucide-react";
import Link from "next/link";

import { AppMark } from "@/components/brand/app-mark";
import { ContractUploadDropzone } from "@/components/landing/contract-upload-dropzone";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const easeOut = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-48px" },
  transition: { duration: 0.5, ease: easeOut },
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
  viewport: { once: true, margin: "-40px" },
};

const staggerItem = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.45, ease: easeOut },
};

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-pretty text-base text-muted-foreground sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

function scrollToUploadSection() {
  document
    .getElementById("upload-section")
    ?.scrollIntoView({ behavior: "smooth" });
}

const steps = [
  {
    n: 1,
    title: "Upload",
    body: "Drag and drop your lease, freelance agreement, or NDA.",
    icon: Upload,
  },
  {
    n: 2,
    title: "Scan",
    body: "Our legal AI reads the document in seconds.",
    icon: ScanSearch,
  },
  {
    n: 3,
    title: "Review",
    body: "Navigate our dashboard to see exactly where risks are hidden.",
    icon: LayoutDashboard,
  },
  {
    n: 4,
    title: "Export",
    body: "Download a clean PDF report to share with your lawyer.",
    icon: FileDown,
  },
] as const;

export function LandingPage() {
  return (
    <div className="flex min-h-full flex-col bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <AppMark />
          <nav className="flex items-center gap-1 sm:gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={scrollToUploadSection}
            >
              Upload
            </Button>
            <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/dashboard" />}>
              Dashboard
            </Button>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero — full-viewport band, story starts here */}
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 text-center">
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,var(--color-primary)_0%,transparent_55%)] opacity-[0.12]"
            aria-hidden
          />
          <motion.div
            className="flex w-full max-w-5xl flex-col items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: easeOut }}
          >
            <h1 className="mx-auto mb-6 max-w-5xl text-balance text-5xl font-extrabold leading-tight tracking-tight text-foreground md:text-7xl md:leading-[1.1]">
              Don&apos;t Sign Away Your Rights.{" "}
              <br className="hidden md:block" />
              Understand Any Contract in Seconds.
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-pretty text-xl text-muted-foreground">
              ContractClarity uses advanced AI to instantly translate dense legal
              jargon into plain English, flag hidden risks, and summarize your
              exact liabilities before you sign.
            </p>
            <div className="flex flex-col items-center gap-3">
              <Button
                type="button"
                size="lg"
                className="h-11 min-w-[min(100%,280px)] px-8 text-base shadow-sm"
                onClick={scrollToUploadSection}
              >
                Analyze a Document for Free
              </Button>
              <p className="max-w-md text-center text-xs leading-relaxed text-muted-foreground sm:text-sm">
                No credit card required. Supports PDF and Word documents. Strict
                privacy protocols applied.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Why ContractClarity */}
        <section className="px-4 py-20 sm:px-6 sm:py-28">
          <motion.div {...fadeUp}>
            <SectionHeading
              eyebrow="Why ContractClarity"
              title="Clarity before you commit"
              subtitle="Three ways we help you read between the lines."
            />
          </motion.div>
          <motion.div
            className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.div variants={staggerItem}>
              <Card className="h-full border-border/80 shadow-sm transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="mb-1 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <ShieldAlert className="size-5" aria-hidden />
                  </div>
                  <CardTitle className="text-lg">Spot the Red Flags</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  We automatically highlight exploitative clauses, hidden fees,
                  and unusual liabilities that standard contracts try to bury.
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={staggerItem}>
              <Card className="h-full border-border/80 shadow-sm transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="mb-1 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Languages className="size-5" aria-hidden />
                  </div>
                  <CardTitle className="text-lg">
                    Plain English Translations
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Click on any confusing paragraph and get a 5th-grade reading
                  level explanation of what it actually means.
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={staggerItem}>
              <Card className="h-full border-border/80 shadow-sm transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="mb-1 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <ListChecks className="size-5" aria-hidden />
                  </div>
                  <CardTitle className="text-lg">Know Your Obligations</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Instantly generate a clear, bulleted checklist of what you owe,
                  what you must deliver, and how you can legally walk away.
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        {/* How it works — steps */}
        <section className="border-t bg-muted/20 px-4 py-20 sm:px-6 sm:py-28">
          <motion.div {...fadeUp}>
            <SectionHeading
              eyebrow="How it works"
              title="From file to confidence in four steps"
            />
          </motion.div>
          <div className="mx-auto mt-14 max-w-6xl">
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {steps.map((step, i) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    delay: i * 0.06,
                    duration: 0.45,
                    ease: easeOut,
                  }}
                  className="relative flex gap-4 lg:flex-col lg:gap-5"
                >
                  <div className="flex shrink-0 flex-col items-center lg:items-start">
                    <span className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      {step.n}
                    </span>
                    {i < steps.length - 1 ? (
                      <div
                        className="mt-2 hidden h-full min-h-[2rem] w-px bg-border lg:block"
                        aria-hidden
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 pb-2 lg:pb-0">
                    <div className="mb-2 inline-flex items-center gap-2 text-primary">
                      <step.icon className="size-4" aria-hidden />
                      <span className="text-sm font-semibold text-foreground">
                        {step.title}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Built for real decisions — use cases */}
        <section className="px-4 py-20 sm:px-6 sm:py-28">
          <motion.div {...fadeUp}>
            <SectionHeading
              eyebrow="Built for real decisions"
              title="Who uses ContractClarity"
            />
          </motion.div>
          <motion.div
            className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.div variants={staggerItem}>
              <Card className="h-full border-border/80">
                <CardHeader>
                  <div className="mb-1 flex size-10 items-center justify-center rounded-lg bg-muted text-foreground">
                    <Briefcase className="size-5" aria-hidden />
                  </div>
                  <CardTitle className="text-lg">Freelancers</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Decode MSAs, SOWs, and NDAs before you trade IP or unlimited
                  revisions for a signature.
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={staggerItem}>
              <Card className="h-full border-border/80">
                <CardHeader>
                  <div className="mb-1 flex size-10 items-center justify-center rounded-lg bg-muted text-foreground">
                    <Home className="size-5" aria-hidden />
                  </div>
                  <CardTitle className="text-lg">Renters</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Spot one-sided lease terms, fee traps, and exit clauses before
                  you put down a deposit.
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={staggerItem}>
              <Card className="h-full border-border/80">
                <CardHeader>
                  <div className="mb-1 flex size-10 items-center justify-center rounded-lg bg-muted text-foreground">
                    <Rocket className="size-5" aria-hidden />
                  </div>
                  <CardTitle className="text-lg">Founders</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Move faster on vendor contracts and early hires with a
                  shareable PDF your counsel can trust.
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        {/* Final CTA + sole upload zone */}
        <section
          id="upload-section"
          className="scroll-mt-20 px-4 pb-24 pt-8 sm:px-6 sm:pb-32 sm:pt-12"
        >
          <motion.div
            {...fadeUp}
            className="mx-auto max-w-4xl rounded-2xl border border-border/80 bg-gradient-to-br from-muted/60 to-muted/30 px-6 py-14 text-center shadow-sm sm:px-12 sm:py-16"
          >
            <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Ready to sign with confidence?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
              Upload a contract now and see obligations, red flags, and jargon
              decoded in one place.
            </p>
            <div className="mt-10 flex justify-center">
              <ContractUploadDropzone />
            </div>
            <p className="mx-auto mt-8 max-w-lg text-center text-xs text-muted-foreground">
              Requires{" "}
              <code className="rounded bg-muted px-1 py-0.5 font-mono text-[0.65rem]">
                ANTHROPIC_API_KEY
              </code>{" "}
              in{" "}
              <code className="rounded bg-muted px-1 py-0.5 font-mono text-[0.65rem]">
                .env.local
              </code>{" "}
              for AI analysis.
            </p>
          </motion.div>
        </section>
      </main>

      <footer className="mt-auto border-t py-8 text-center text-xs text-muted-foreground">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          © {new Date().getFullYear()} ContractClarity — Not legal advice;
          consult a qualified attorney for binding decisions.
        </div>
      </footer>
    </div>
  );
}
