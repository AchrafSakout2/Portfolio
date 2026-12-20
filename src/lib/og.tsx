import "server-only";

import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { type Locale, routing } from "@/i18n/routing";
import { siteConfig } from "@/lib/seo";

/** Open Graph / Twitter card size (1.91:1). */
export const ogSize = { width: 1200, height: 630 };

/** Palette for the cards (no CSS variables in next/og). */
const colors = { bg: "#3d3d3d", fg: "#ebecee", muted: "#b0b2b5", accent: "#c4e326" };

/** Falls back to the default locale for unknown values (the image route has no notFound()). */
export function toLocale(raw: string): Locale {
  return (routing.locales as readonly string[]).includes(raw)
    ? (raw as Locale)
    : routing.defaultLocale;
}

type OgCardProps = {
  /** Small mono line above the title, e.g. "// portfolio". */
  eyebrow: string;
  title: string;
  /** Lines under the title, in muted colour. */
  lines: string[];
  /** Headline figure shown in the accent colour (case studies). */
  metric?: { value: string; label: string };
  /** Smaller title for long case study names. */
  compact?: boolean;
};

const fontDir = join(process.cwd(), "src/assets/fonts");

/**
 * Logo + site fonts, read once and cached. File reads are uncached I/O for Cache Components:
 * without "use cache" they make every card render at request time instead of at build time.
 * Base64 strings so the cached value serialises cleanly.
 */
async function loadAssets() {
  "use cache";
  const base64 = async (path: string) => (await readFile(path)).toString("base64");
  const [logo, regular, bold, mono] = await Promise.all([
    base64(join(process.cwd(), "public/brand/logo-mark.png")),
    base64(join(fontDir, "space-grotesk-latin-400-normal.woff")),
    base64(join(fontDir, "space-grotesk-latin-700-normal.woff")),
    base64(join(fontDir, "jetbrains-mono-latin-400-normal.woff")),
  ]);
  return { logo, fonts: { regular, bold, mono } };
}

/** Site fonts as .woff (next/og cannot read woff2). Latin subset, SIL OFL (licences alongside). */
function toFonts(fonts: { regular: string; bold: string; mono: string }) {
  const data = (b64: string) => Buffer.from(b64, "base64");
  const [regular, bold, mono] = [data(fonts.regular), data(fonts.bold), data(fonts.mono)];
  return [
    { name: "Space Grotesk", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Space Grotesk", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "JetBrains Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ];
}

/** Shared layout for every social card, so they all look like the site. */
export async function renderOgCard({ eyebrow, title, lines, metric, compact }: OgCardProps) {
  const assets = await loadAssets();
  const logoSrc = `data:image/png;base64,${assets.logo}`;
  const fonts = toFonts(assets.fonts);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: colors.bg,
        color: colors.fg,
        fontFamily: "Space Grotesk",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={compact ? 77 : 115} height={compact ? 64 : 96} alt="" />
        {compact && <div style={{ fontSize: 28, color: colors.muted }}>{siteConfig.name}</div>}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: compact ? 16 : 20 }}>
        <div style={{ fontSize: 28, color: colors.accent, fontFamily: "JetBrains Mono" }}>
          {eyebrow}
        </div>
        <div
          style={{
            fontSize: compact ? 50 : 92,
            fontWeight: 700,
            letterSpacing: compact ? -1 : -2,
            lineHeight: compact ? 1.15 : 1,
            // Long titles: at most 3 lines
            display: "block",
            lineClamp: 3,
          }}
        >
          {title}
        </div>
        {metric && (
          <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
            <div style={{ fontSize: 44, fontWeight: 700, color: colors.accent }}>
              {metric.value}
            </div>
            <div style={{ fontSize: 30, color: colors.muted }}>{metric.label}</div>
          </div>
        )}
        {lines.map((line, i) => (
          <div key={line} style={{ fontSize: compact || i > 0 ? 30 : 40, color: colors.muted }}>
            {line}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", height: 8, width: 160, background: colors.accent }} />
    </div>,
    { ...ogSize, fonts },
  );
}
