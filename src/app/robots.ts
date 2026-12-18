import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/*/styleguide"],
    },
    sitemap: new URL("/sitemap.xml", siteConfig.url).href,
    host: siteConfig.url.origin,
  };
}
