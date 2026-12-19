import type { ComponentType } from "react";

import { LayoutIcon, RocketIcon, SparklesIcon } from "@/components/icons";
import type { ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/cn";

const icons: Record<ProjectCategory, ComponentType<{ size?: number }>> = {
  fullstack: LayoutIcon,
  ai: SparklesIcon,
  delivery: RocketIcon,
};

/** Where the glow sits, so cards of different categories don't look identical. */
const glow: Record<ProjectCategory, string> = {
  fullstack: "-top-1/3 -left-1/4",
  ai: "-right-1/4 -bottom-1/3",
  delivery: "-top-1/3 left-1/3",
};

type ProjectVisualProps = {
  category: ProjectCategory;
  metric?: { value: string; label: string };
  className?: string;
};

/**
 * Abstract project visual (grid, glow, category icon) with the headline figure, if any.
 * Client apps are internal: no screenshots, so this stands in for an image.
 */
export function ProjectVisual({ category, metric, className }: ProjectVisualProps) {
  const Icon = icons[category];

  return (
    <div
      className={cn(
        "relative isolate flex items-end overflow-hidden rounded-xl border border-border bg-bg p-5",
        className,
      )}
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-70" />
      <div
        aria-hidden
        className={cn(
          "absolute -z-10 size-3/4 glow-accent transition-transform duration-700 ease-out-expo group-hover:scale-125",
          glow[category],
        )}
      />

      <span
        aria-hidden
        className="absolute top-5 right-5 inline-flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent"
      >
        <Icon size={22} />
      </span>

      {!metric && (
        <span aria-hidden className="text-accent/25">
          <Icon size={72} />
        </span>
      )}

      {metric && (
        <span className="flex flex-col">
          <span className="font-display text-3xl font-semibold text-accent sm:text-4xl">
            {metric.value}
          </span>
          <span className="font-mono text-xs text-muted-fg">{metric.label}</span>
        </span>
      )}
    </div>
  );
}
