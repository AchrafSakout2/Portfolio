import { getTranslations } from "next-intl/server";

import { ProjectVisual } from "@/components/ProjectVisual";
import { Container, SectionTitle, Tag } from "@/components/ui";
import { getContent } from "@/content";
import type { ProjectCategory } from "@/content/projects";
import type { Locale } from "@/i18n/routing";

import { type WorkCard, WorkGrid } from "./WorkGrid";

/** "My work": one featured case study, then a filterable grid of the others. */
export async function Work({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Sections.work" });
  const { projects, projectCategories } = getContent(locale);

  const featured = projects.find((p) => p.featured) ?? projects[0];
  const categoryLabel = (id: ProjectCategory) =>
    projectCategories.find((c) => c.id === id)?.label ?? id;

  const cards: WorkCard[] = projects
    .filter((p) => p.slug !== featured.slug)
    .map((p) => ({
      slug: p.slug,
      category: p.category,
      categoryLabel: categoryLabel(p.category),
      sector: p.sector,
      year: p.year,
      title: p.title,
      summary: p.summary,
      metric: p.metric,
      stack: p.stack,
    }));

  // Counts match the grid below (the featured project is shown on its own)
  const filters = [
    { id: "all" as const, label: t("all"), count: cards.length },
    ...projectCategories.map((c) => ({
      id: c.id,
      label: c.label,
      count: cards.filter((p) => p.category === c.id).length,
    })),
  ].filter((f) => f.count > 0);

  const results = Object.fromEntries(
    filters.map((f) => [f.id, `${f.label}: ${t("count", { count: f.count })}`]),
  ) as Record<ProjectCategory | "all", string>;

  return (
    <section id="work" aria-labelledby="work-title" className="py-24 sm:py-32">
      <Container>
        <SectionTitle
          id="work-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          highlight={t("highlight")}
          intro={t("intro")}
        />

        <article className="group grid gap-8 rounded-card border border-border bg-surface p-4 transition-colors duration-300 hover:border-accent/60 sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-8">
          <ProjectVisual
            category={featured.category}
            metric={featured.metric}
            className="aspect-[16/10] lg:aspect-auto lg:min-h-80"
          />

          <div className="flex flex-col px-1 pb-1 sm:px-2 lg:px-0 lg:py-2">
            <p className="font-mono text-xs text-muted-fg">
              <span className="text-accent">{`// ${t("featured")}`}</span>
              {` · ${categoryLabel(featured.category)} · ${featured.sector} · ${featured.year}`}
            </p>
            <h3 className="mt-4 text-h3 font-semibold">{featured.title}</h3>
            <p className="mt-4 leading-relaxed text-muted-fg">{featured.summary}</p>

            <dl className="mt-6 grid gap-4 border-t border-border pt-6 text-sm">
              <div>
                <dt className="font-mono text-xs text-accent">{t("role")}</dt>
                <dd className="mt-1 text-fg">{featured.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-accent">{t("outcome")}</dt>
                <dd className="mt-1 leading-relaxed text-fg">{featured.outcome[0]}</dd>
              </div>
            </dl>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label={t("stack")}>
              {featured.stack.map((tech) => (
                <li key={tech}>
                  <Tag>{tech}</Tag>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <WorkGrid
          projects={cards}
          filters={filters}
          labels={{ filter: t("filterLabel"), stack: t("stack"), results }}
        />
      </Container>
    </section>
  );
}
