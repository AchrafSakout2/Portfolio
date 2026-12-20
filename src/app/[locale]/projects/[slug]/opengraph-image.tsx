import { getTranslations } from "next-intl/server";

import { getProject, projectSlugs } from "@/content";
import { type Locale, routing } from "@/i18n/routing";
import { renderOgCard, toLocale } from "@/lib/og";
import { siteConfig } from "@/lib/seo";

export const alt = "Achraf Sakout · Case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** One card per case study and locale, generated at build time. */
export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projectSlugs.map((slug) => ({ locale, slug })));
}

/** Cached so reading messages doesn't keep the card from being prerendered. */
async function caseStudyLabel(locale: Locale) {
  "use cache";
  const t = await getTranslations({ locale, namespace: "Project" });
  return t("caseStudy");
}

/** Social share card for a case study: title, headline figure, category, sector and year. */
export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = toLocale(raw);
  const data = getProject(locale, slug);

  // Unknown slug: fall back to the generic card rather than failing the request
  if (!data) {
    return renderOgCard({
      eyebrow: "// portfolio",
      title: siteConfig.name,
      lines: [siteConfig.i18n[locale].jobTitle],
    });
  }

  const { project, categoryLabel } = data;
  return renderOgCard({
    eyebrow: `// ${await caseStudyLabel(locale)}`,
    title: project.title,
    metric: project.metric,
    lines: [[categoryLabel, project.sector, project.year].filter(Boolean).join(" · ")],
    compact: true,
  });
}
