import Link from "next/link";
import { Scale } from "lucide-react";

import { cn } from "@/lib/utils";

type AppMarkProps = {
  className?: string;
  href?: string;
};

export function AppMark({ className, href = "/" }: AppMarkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 font-semibold tracking-tight text-foreground",
        className
      )}
    >
      <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
        <Scale className="size-4" aria-hidden />
      </span>
      <span className="text-base sm:text-lg">ContractClarity</span>
    </Link>
  );
}
