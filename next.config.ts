import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // Dev only: let phones on the local Wi-Fi load the dev server's JS (e.g. http://192.168.1.2:3000).
  // Without this, Next blocks /_next dev resources from other hosts and nothing interactive works.
  allowedDevOrigins: ["192.168.1.*"],
  images: {
    // AVIF first (smaller), WebP for browsers without it
    formats: ["image/avif", "image/webp"],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin({
  requestConfig: "./src/i18n/request.ts",
  experimental: {
    // ICU messages compiled at build time: the client ships a small formatter, not the ICU parser
    messages: { path: "./messages", format: "json", locales: "infer", precompile: true },
  },
});

export default withNextIntl(nextConfig);
