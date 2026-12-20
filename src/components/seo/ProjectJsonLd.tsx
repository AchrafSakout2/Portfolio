import type { Locale } from "@/i18n/routing";
import { localePath, projectPath, siteConfig } from "@/lib/seo";

import { JsonLd } from "./JsonLd";

type ProjectJsonLdProps = {
  locale: Locale;
  slug: string;
  title: string;
  summary: string;
  year: string;
  stack: string[];
};

/**
 * schema.org CreativeWork for a case study, authored by the Person from PersonJsonLd,
 * plus a breadcrumb (home → case study). Client named by sector only, as on the page.
 */
export function ProjectJsonLd({ locale, slug, title, summary, year, stack }: ProjectJsonLdProps) {
  const base = siteConfig.url.href.replace(/\/$/, "");
  const home = `${base}${localePath(locale)}`;
  const url = `${base}${localePath(locale, projectPath(slug))}`;

  return (
    <JsonLd
      data={[
        {
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "@id": `${url}#case-study`,
          name: title,
          headline: title,
          description: summary,
          url,
          inLanguage: locale,
          dateCreated: year,
          keywords: stack.join(", "),
          image: `${url}/opengraph-image`,
          author: { "@id": `${base}/#person` },
          isPartOf: { "@id": `${base}/#website` },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: siteConfig.name, item: home },
            { "@type": "ListItem", position: 2, name: title, item: url },
          ],
        },
      ]}
    />
  );
}
