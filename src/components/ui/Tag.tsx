import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

/** Small mono pill for tech stacks and categories. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-fg transition-colors duration-200 hover:border-accent hover:text-accent",
        className,
      )}
    >
      {children}
    </span>
  );
}
