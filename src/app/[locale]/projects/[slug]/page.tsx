import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { Suspense } from "react";

import { Container } from "@/components/ui";
import { getProject, projectSlugs } from "@/content";
import { routing } from "@/i18n/routing";
import { buildMetadata, projectPath } from "@/lib/seo";
import { ProjectDetail, ProjectDetailSkeleton } from "@/sections/ProjectDetail";

/** One static page per case study (the locale comes from the parent layout's params). */
export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const data = getProject(locale, slug);
  if (!data) return {};
  return buildMetadata({
    locale,
    path: projectPath(slug),
    title: data.project.title,
    description: data.project.summary,
    ogType: "article",
  });
}

/** Full page for a case study: shown on direct visits, refreshes and shared links. */
export default function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  return (
    <section aria-labelledby="project-title" className="py-12 sm:py-20">
      <Container>
        {/* params are read inside the boundary so client navigations stay instant */}
        <Suspense fallback={<ProjectDetailSkeleton />}>
          <ProjectDetail params={params} />
        </Suspense>
      </Container>
    </section>
  );
}
