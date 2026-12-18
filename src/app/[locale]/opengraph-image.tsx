import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { type Locale, routing } from "@/i18n/routing";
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
  const { locale: raw } = await params;
  const locale: Locale = (routing.locales as readonly string[]).includes(raw)
    ? (raw as Locale)
    : routing.defaultLocale;
  const t = siteConfig.i18n[locale];

  const logo = await readFile(join(process.cwd(), "public/brand/logo-mark.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#3d3d3d",
        color: "#ebecee",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logoSrc} width={115} height={96} alt="" />
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 28, color: "#c4e326", fontFamily: "monospace" }}>
          {"// portfolio"}
        </div>
        <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -2, lineHeight: 1 }}>
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 40, color: "#b0b2b5" }}>{t.jobTitle}</div>
        <div style={{ fontSize: 30, color: "#b0b2b5" }}>Java · Spring Boot · Angular</div>
      </div>
      <div style={{ display: "flex", height: 8, width: 160, background: "#c4e326" }} />
    </div>,
    size,
  );
}
