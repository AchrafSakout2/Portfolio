"use client";

import { useState } from "react";

import { ProjectVisual } from "@/components/ProjectVisual";
import { SectorLabel } from "@/components/SectorLabel";
import { Tag } from "@/components/ui";
import type { ProjectCategory, ProjectImage } from "@/content/projects";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { sectionHref } from "@/lib/nav";
import { projectPath } from "@/lib/seo";

export type WorkCard = {
  slug: string;
  category: ProjectCategory;
  categoryLabel: string;
  sector: string;
  sectorCode?: string;
  year: string;
  title: string;
  summary: string;
  metric?: { value: string; label: string };
  image?: ProjectImage;
  stack: string[];
  hasTestimonial: boolean;
};

type Filter = ProjectCategory | "all";

type WorkGridProps = {
  projects: WorkCard[];
  filters: { id: Filter; label: string; count: number }[];
  labels: {
    filter: string;
    stack: string;
    testimonial: string;
    viewProject: string;
    results: Record<Filter, string>;
  };
};

/** Category filter (with counts) and the case studies grid. */
export function WorkGrid({ projects, filters, labels }: WorkGridProps) {
  const [active, setActive] = useState<Filter>("all");
  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="mt-16 sm:mt-24">
      <div
        role="group"
        aria-label={labels.filter}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {filters.map((f) => {
          const pressed = f.id === active;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => setActive(f.id)}
              className={cn(
                "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors duration-200",
                pressed
                  ? "border-accent bg-accent text-on-accent"
                  : "border-border text-fg hover:border-accent hover:text-accent",
              )}
            >
              {f.label}
              <span
                className={cn("font-mono text-xs", pressed ? "text-on-accent/80" : "text-muted-fg")}
              >
                {f.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Announces the result count to screen readers when the filter changes */}
      <p aria-live="polite" className="sr-only">
        {labels.results[active]}
      </p>

      {/* Masonry via CSS columns (cards keep their image's ratio). Keyed by filter so the cards
          re-run their entrance animation. */}
      <ul key={active} className="mt-8 gap-6 md:columns-2">
        {visible.map((project, i) => (
          <li
            key={project.slug}
            style={{ animationDelay: `${i * 60}ms` }}
            className="mb-6 animate-fade-up break-inside-avoid"
          >
            <article className="group relative flex flex-col rounded-card border border-border bg-surface p-4 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-surface-2 sm:p-5">
              <ProjectVisual
                category={project.category}
                metric={project.metric}
                image={project.image}
                className={project.image ? undefined : "aspect-[16/9]"}
              />

              <div className="flex flex-col px-1 pt-5 pb-1 sm:px-2">
                <p className="font-mono text-xs text-muted-fg">
                  <span className="text-accent">{project.categoryLabel}</span>
                  {" · "}
                  <SectorLabel sector={project.sector} code={project.sectorCode} />
                  {` · ${project.year}`}
                </p>
                <h3 className="mt-3 text-h3 font-semibold">{project.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-fg">{project.summary}</p>

                {project.hasTestimonial && (
                  <Link
                    href={sectionHref("testimonials")}
                    className="relative z-10 mt-3 inline-flex min-h-11 items-center gap-1 self-start text-sm font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    {labels.testimonial} <span aria-hidden>→</span>
                  </Link>
                )}

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={labels.stack}>
                  {project.stack.map((tech) => (
                    <li key={tech}>
                      <Tag>{tech}</Tag>
                    </li>
                  ))}
                </ul>

                <Link
                  href={projectPath(project.slug)}
                  data-project={project.slug}
                  scroll={false}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-fg transition-colors group-hover:text-accent after:absolute after:inset-0 after:rounded-card after:content-['']"
                >
                  {labels.viewProject}
                  <span className="sr-only">{`: ${project.title}`}</span>
                  <span
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
