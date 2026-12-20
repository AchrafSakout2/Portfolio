import { routing } from "@/i18n/routing";
import { renderOgCard, toLocale } from "@/lib/og";
import { siteConfig } from "@/lib/seo";

export const alt = "Achraf Sakout · Full Stack · Java · Spring Boot · Angular";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Pre-render one image per locale at build time. */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** Social share card (Open Graph + Twitter), one per locale, generated at build time. */
export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const locale = toLocale((await params).locale);
  return renderOgCard({
    eyebrow: "// portfolio",
    title: siteConfig.name,
    lines: [siteConfig.i18n[locale].jobTitle, "Java · Spring Boot · Angular"],
  });
}
