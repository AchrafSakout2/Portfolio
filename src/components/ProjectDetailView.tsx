import { useTranslations } from "next-intl";

import { ProjectVisual } from "@/components/ProjectVisual";
import { SectorLabel } from "@/components/SectorLabel";
import { Tag } from "@/components/ui";
import type { ProjectView } from "@/content";
import { Link } from "@/i18n/navigation";
import { sectionHref } from "@/lib/nav";
import { projectPath } from "@/lib/seo";

type ProjectDetailViewProps = {
  data: ProjectView;
  /** "page": the project's own page (title is the page's <h1>). "modal": dialog on the home page (<h2>). */
  variant: "page" | "modal";
  /** id of the title, so the dialog can use it as its accessible name. */
  titleId?: string;
};

/**
 * Full case study: visual, context, approach, results, role, stack and links to the neighbours.
 * No server-only APIs, so the same markup renders on the static page and in the client modal.
 */
export function ProjectDetailView({ data, variant, titleId }: ProjectDetailViewProps) {
  const t = useTranslations("Project");
  const { project, prev, next, categoryLabel } = data;

  // Keep heading levels in order: the page owns the <h1>; inside the home page modal the title is an <h2>
  const Title = variant === "page" ? "h1" : "h2";
  const Sub = variant === "page" ? "h2" : "h3";

  return (
    <article className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-24">
          <ProjectVisual
            category={project.category}
            metric={project.metric}
            image={project.image}
            sizes="(min-width: 1024px) 28rem, 100vw"
            eager={variant === "page"}
          />
          <p className="mt-3 text-xs text-muted-fg">{t("confidential")}</p>
        </div>
      </div>

      <div className="lg:col-span-7">
        <p className="font-mono text-xs text-muted-fg">
          <span className="text-accent">{categoryLabel}</span>
          {" · "}
          <SectorLabel sector={project.sector} code={project.sectorCode} />
          {` · ${project.year}`}
        </p>
        <Title
          id={titleId}
          className={
            variant === "page"
              ? "mt-4 text-h2 font-semibold"
              : "mt-4 text-h3 font-semibold sm:text-[2rem] sm:leading-tight"
          }
        >
          {project.title}
        </Title>
        <p className="mt-5 text-lg leading-relaxed text-muted-fg">{project.summary}</p>

        <dl className="mt-8 grid gap-4 border-y border-border py-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-mono text-xs text-accent">{t("role")}</dt>
            <dd className="mt-1 text-fg">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-accent">{t("stack")}</dt>
            <dd className="mt-2">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Tag>{tech}</Tag>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <section className="mt-10">
          <Sub className="font-mono text-sm text-accent">{`// ${t("challenge")}`}</Sub>
          <p className="mt-3 leading-relaxed text-fg">{project.challenge}</p>
        </section>

        <section className="mt-10">
          <Sub className="font-mono text-sm text-accent">{`// ${t("approach")}`}</Sub>
          <ol className="mt-4 grid gap-3">
            {project.approach.map((step, i) => (
              <li key={step} className="flex gap-4 leading-relaxed">
                <span
                  aria-hidden
                  className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-border font-mono text-xs text-accent"
                >
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10">
          <Sub className="font-mono text-sm text-accent">{`// ${t("outcome")}`}</Sub>
          <ul className="mt-4 grid gap-2">
            {project.outcome.map((o) => (
              <li key={o} className="flex gap-3 leading-relaxed">
                <span aria-hidden className="text-accent">
                  ▹
                </span>
                {o}
              </li>
            ))}
          </ul>
          {project.hasTestimonial && (
            <Link
              href={sectionHref("testimonials")}
              className="mt-2 inline-flex min-h-11 items-center gap-1 font-semibold text-accent underline-offset-4 hover:underline"
            >
              {t("testimonial")} <span aria-hidden>→</span>
            </Link>
          )}
        </section>

        <nav
          aria-label={`${t("prev")} / ${t("next")}`}
          className="mt-12 grid gap-3 border-t border-border pt-6 sm:grid-cols-2"
        >
          {[
            { label: t("prev"), p: prev, arrow: "←", align: "" },
            { label: t("next"), p: next, arrow: "→", align: "sm:text-right" },
          ].map(({ label, p, arrow, align }) => (
            <Link
              key={label}
              href={projectPath(p.slug)}
              // Inside the home page modal, ProjectModalHost intercepts this link (data-project)
              data-project={p.slug}
              className={`group/nav flex min-h-11 flex-col rounded-xl border border-border p-4 transition-colors hover:border-accent ${align}`}
            >
              <span className="font-mono text-xs text-muted-fg">
                {arrow === "←" ? `${arrow} ${label}` : `${label} ${arrow}`}
              </span>
              <span className="mt-1 font-semibold group-hover/nav:text-accent">{p.title}</span>
            </Link>
          ))}
        </nav>
      </div>
    </article>
  );
}
