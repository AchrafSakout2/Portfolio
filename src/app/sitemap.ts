import type { MetadataRoute } from "next";

import { routing } from "@/i18n/routing";
import { indexablePaths, languageAlternates, localePath, siteConfig } from "@/lib/seo";

const abs = (path: string) => new URL(path, siteConfig.url).href;

/** One entry per page per locale, each with hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: abs(localePath(locale, path)),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(path)).map(([lang, href]) => [lang, abs(href)]),
        ),
      },
    })),
  );
}
