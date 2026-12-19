import Image from "next/image";
import type { ComponentType } from "react";

import { LayoutIcon, RocketIcon, SparklesIcon } from "@/components/icons";
import type { ProjectCategory, ProjectImage } from "@/content/projects";
import { cn } from "@/lib/cn";

const icons: Record<ProjectCategory, ComponentType<{ size?: number }>> = {
  fullstack: LayoutIcon,
  ai: SparklesIcon,
  delivery: RocketIcon,
};

/** Where the glow sits, so fallback visuals of different categories don't look identical. */
const glow: Record<ProjectCategory, string> = {
  fullstack: "-top-1/3 -left-1/4",
  ai: "-right-1/4 -bottom-1/3",
  delivery: "-top-1/3 left-1/3",
};

type ProjectVisualProps = {
  category: ProjectCategory;
  metric?: { value: string; label: string };
  image?: ProjectImage;
  /** `sizes` for next/image, matching the layout the visual sits in. */
  sizes?: string;
  /** Use the image's own aspect ratio (masonry). Off when the parent sets the shape. */
  naturalRatio?: boolean;
  /** Above the fold and likely the LCP (project page): load it right away. */
  eager?: boolean;
  className?: string;
};

/**
 * Project visual: an abstract illustration (decorative, no client screenshots) or, without one,
 * a grid + glow fallback. Shows the category icon and the headline figure, if any.
 */
export function ProjectVisual({
  category,
  metric,
  image,
  sizes = "(min-width: 768px) 50vw, 100vw",
  naturalRatio = true,
  eager = false,
  className,
}: ProjectVisualProps) {
  const Icon = icons[category];

  return (
    <div
      className={cn(
        "relative isolate flex items-end overflow-hidden rounded-xl border border-border bg-bg p-5",
        className,
      )}
      style={
        image && naturalRatio ? { aspectRatio: `${image.width} / ${image.height}` } : undefined
      }
    >
      {image ? (
        <>
          <Image
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            sizes={sizes}
            loading={eager ? "eager" : undefined}
            fetchPriority={eager ? "high" : undefined}
            className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
          />
          {/* Keeps the metric readable over the picture */}
          {metric && (
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-bg/90 to-transparent"
            />
          )}
        </>
      ) : (
        <>
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-70" />
          <div
            aria-hidden
            className={cn(
              "absolute -z-10 size-3/4 glow-accent transition-transform duration-700 ease-out-expo group-hover:scale-125",
              glow[category],
            )}
          />
          {!metric && (
            <span aria-hidden className="text-accent/25">
              <Icon size={72} />
            </span>
          )}
        </>
      )}

      <span
        aria-hidden
        className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-xl bg-bg/70 text-accent backdrop-blur-sm"
      >
        <Icon size={22} />
      </span>

      {metric && (
        <span className="flex flex-col">
          <span className="font-display text-3xl font-semibold text-accent sm:text-4xl">
            {metric.value}
          </span>
          <span className="font-mono text-xs text-fg">{metric.label}</span>
        </span>
      )}
    </div>
  );
}
