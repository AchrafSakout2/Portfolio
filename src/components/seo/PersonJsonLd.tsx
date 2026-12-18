import type { Locale } from "@/i18n/routing";
import { localePath, siteConfig } from "@/lib/seo";

import { JsonLd } from "./JsonLd";

type PersonJsonLdProps = {
  locale: Locale;
  /** Override the job title (defaults to the localized one in siteConfig). */
  jobTitle?: string;
  /** Extra skills appended to siteConfig.knowsAbout. */
  knowsAbout?: string[];
};

/**
 * schema.org Person + WebSite for the portfolio owner.
 * Rendered once per page (in the locale layout). No phone or email on purpose.
 */
export function PersonJsonLd({ locale, jobTitle, knowsAbout = [] }: PersonJsonLdProps) {
  const base = siteConfig.url.href.replace(/\/$/, "");
  const personId = `${base}/#person`;

  return (
    <JsonLd
      data={[
        {
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": personId,
          name: siteConfig.name,
          jobTitle: jobTitle ?? siteConfig.i18n[locale].jobTitle,
          url: `${base}${localePath(locale)}`,
          image: `${base}/brand/logo-square.webp`,
          sameAs: [...siteConfig.sameAs],
          address: {
            "@type": "PostalAddress",
            addressLocality: siteConfig.location.city,
            addressCountry: siteConfig.location.countryCode,
          },
          knowsAbout: [...siteConfig.knowsAbout, ...knowsAbout],
          knowsLanguage: ["fr", "en"],
        },
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${base}/#website`,
          name: siteConfig.name,
          url: base,
          inLanguage: locale,
          author: { "@id": personId },
        },
      ]}
    />
  );
}
