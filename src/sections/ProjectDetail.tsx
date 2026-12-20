import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ProjectDetailView } from "@/components/ProjectDetailView";
import { ProjectJsonLd } from "@/components/seo";
import { getProject } from "@/content";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { sectionHref } from "@/lib/nav";

/**
 * Case study page body. Reads the route params itself, so the page can wrap it in <Suspense>
 * and keep its navigation shell instant.
 */
export async function ProjectDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const data = getProject(locale, slug);
  if (!data) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Project" });

  const { project } = data;

  return (
    <>
      <ProjectJsonLd
        locale={locale}
        slug={slug}
        title={project.title}
        summary={project.summary}
        year={project.year}
        stack={project.stack}
      />
      <Link
        href={sectionHref("work")}
        className="mb-8 inline-flex min-h-11 items-center gap-2 font-mono text-sm text-muted-fg transition-colors hover:text-accent"
      >
        <span aria-hidden>←</span> {t("back")}
      </Link>
      <ProjectDetailView data={data} variant="page" titleId="project-title" />
    </>
  );
}
/** Placeholder while a case study streams in (same footprint as the real layout). */
export function ProjectDetailSkeleton() {
  return (
    <div aria-hidden className="grid animate-pulse gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="aspect-[4/5] rounded-xl bg-surface lg:col-span-5" />
      <div className="grid content-start gap-4 lg:col-span-7">
        <div className="h-3 w-1/3 rounded bg-surface" />
        <div className="h-10 w-4/5 rounded bg-surface" />
        <div className="h-24 rounded bg-surface" />
        <div className="h-40 rounded bg-surface" />
      </div>
    </div>
  );
}
