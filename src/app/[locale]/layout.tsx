import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PersonJsonLd } from "@/components/seo";
import { getContent } from "@/content";
import { routing } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import { buildMetadata, siteConfig } from "@/lib/seo";

import "./globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const base = buildMetadata({ locale });
  // Child pages set `title: "Page"` and get "Page · Achraf Sakout"
  return {
    ...base,
    title: { default: siteConfig.i18n[locale].title, template: "%s · Achraf Sakout" },
  };
}

/** Mobile-first viewport. Never disable zoom (maximumScale / userScalable): it breaks accessibility. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: siteConfig.themeColor,
  colorScheme: "dark",
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Enables static rendering for this locale
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Layout" });

  return (
    <html lang={locale} dir="ltr" className={`${fontVariables} h-full`}>
      <body className="flex min-h-dvh flex-col">
        {/* Without JavaScript nothing reveals content (see Reveal): show it straight away */}
        <noscript>
          <style>
            {"[data-reveal]{opacity:1!important;transform:none!important;animation:none!important}"}
          </style>
        </noscript>
        <NextIntlClientProvider>
          <a href="#main" className="skip-link">
            {t("skipToContent")}
          </a>

          {/* Hide the testimonials link when there is nothing to show */}
          <SiteHeader
            hiddenSections={getContent(locale).testimonials.length === 0 ? ["testimonials"] : []}
          />

          <main id="main" tabIndex={-1} className="flex flex-1 flex-col safe-x outline-none">
            {children}
          </main>

          <SiteFooter locale={locale} />
        </NextIntlClientProvider>
        <PersonJsonLd locale={locale} />
        {/* Vercel Web Analytics: cookieless page views. Only reports on Vercel deployments */}
        <Analytics />
      </body>
    </html>
  );
}
