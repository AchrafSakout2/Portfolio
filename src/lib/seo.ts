import type { Metadata } from "next";

import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { type Locale, routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";

/**
 * Single source of truth for SEO. Every page builds its metadata with `buildMetadata()`
 * so titles, canonical URLs, hreflang, Open Graph and Twitter cards stay consistent.
 */
export const siteConfig = {
  name: profile.name,
  url: siteUrl,
  /** Social profiles, used for `sameAs` in JSON-LD and footer links. */
  sameAs: [profile.social.linkedin, profile.social.github],
  location: { city: "Casablanca", countryCode: "MA" },
  themeColor: "#3d3d3d",
  /** Open Graph locale codes. */
  ogLocale: { fr: "fr_FR", en: "en_US" } satisfies Record<Locale, string>,
  i18n: {
    fr: {
      jobTitle: "Développeur Full Stack Senior",
      title: "Achraf Sakout · Développeur Full Stack Senior",
      description:
        "Développeur Full Stack Senior (Java, Spring Boot, Angular) basé à Casablanca. Applications critiques, microservices et automatisation IA.",
      keywords: [
        "Développeur Full Stack",
        "Java",
        "Spring Boot",
        "Angular",
        "Microservices",
        "Casablanca",
        "Maroc",
      ],
    },
    en: {
      jobTitle: "Senior Full Stack Developer",
      title: "Achraf Sakout · Senior Full Stack Developer",
      description:
        "Senior Full Stack Developer (Java, Spring Boot, Angular) based in Casablanca, Morocco. Critical business apps, microservices and AI automation.",
      keywords: [
        "Full Stack Developer",
        "Java",
        "Spring Boot",
        "Angular",
        "Microservices",
        "Casablanca",
        "Morocco",
      ],
    },
  } satisfies Record<
    Locale,
    { jobTitle: string; title: string; description: string; keywords: string[] }
  >,
  /** Skills listed in the Person JSON-LD (`knowsAbout`). */
  knowsAbout: [
    "Java",
    "Spring Boot",
    "Spring Cloud",
    "Microservices",
    "REST APIs",
    "Angular",
    "TypeScript",
    "Model Context Protocol",
    "Azure DevOps",
    "Test-Driven Development",
    "Scrum",
  ],
} as const;

/**
 * Indexable pages, without locale prefix ("" = home). Add every new public page here
 * so it appears in the sitemap with its hreflang alternates.
 */
export const indexablePaths: string[] = ["", ...projects.map((p) => projectPath(p.slug))];

/** Path of a case study page, without locale prefix. */
export function projectPath(slug: string): string {
  return `/projects/${slug}`;
}

/** `/fr` + path, e.g. localePath("en", "/projects") → "/en/projects". */
export function localePath(locale: Locale, path = ""): string {
  return `/${locale}${path}`;
}

/** hreflang map for a path: { fr: "/fr/x", en: "/en/x", "x-default": "/fr/x" }. */
export function languageAlternates(path = ""): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = localePath(l, path);
  languages["x-default"] = localePath(routing.defaultLocale, path);
  return languages;
}

type BuildMetadataOptions = {
  locale: Locale;
  /** Path without locale prefix, e.g. "" or "/projects/optimo". */
  path?: string;
  /** Page title. Omit on the home page to use the site title. */
  title?: string;
  description?: string;
  /** Set for pages that must not be indexed (drafts, style guide, ...). */
  noIndex?: boolean;
  /** Open Graph type: "article" for case studies. */
  ogType?: "website" | "article";
};

/** Build complete, consistent metadata for a page. */
export function buildMetadata({
  locale,
  path = "",
  title,
  description,
  noIndex = false,
  ogType = "website",
}: BuildMetadataOptions): Metadata {
  const t = siteConfig.i18n[locale];
  const desc = description ?? t.description;
  const url = localePath(locale, path);
  const otherLocales = routing.locales.filter((l) => l !== locale);
  // Same text as <title> (the layout template adds the name), for share cards
  const socialTitle = title ? `${title} · ${siteConfig.name}` : t.title;

  return {
    metadataBase: siteConfig.url,
    title: title ? title : { absolute: t.title },
    description: desc,
    keywords: t.keywords,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url.href }],
    creator: siteConfig.name,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      type: ogType,
      siteName: siteConfig.name,
      title: socialTitle,
      description: desc,
      url,
      locale: siteConfig.ogLocale[locale],
      alternateLocale: otherLocales.map((l) => siteConfig.ogLocale[l]),
      // Images come from the opengraph-image.tsx / twitter-image.tsx files (locale and case study).
      // A page that sets openGraph replaces the parent object, so each such route needs its own.
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: desc,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large" },
        },
    formatDetection: { telephone: false, email: false, address: false },
  };
}
