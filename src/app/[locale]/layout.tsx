import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { PersonJsonLd } from "@/components/seo";
import { Container } from "@/components/ui";
import { Link } from "@/i18n/navigation";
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
        <NextIntlClientProvider>
          <a href="#main" className="skip-link">
            {t("skipToContent")}
          </a>

          {/* Temporary header: full navigation comes in #5 */}
          <header className="sticky top-0 z-40 bg-bg/85 pt-safe safe-x backdrop-blur">
            <Container className="flex h-16 items-center justify-between">
              <Link href="/" aria-label={t("homeLink")} className="flex items-center">
                <Image src="/brand/logo-mark.webp" alt="" width={38} height={32} priority />
              </Link>
              <LanguageSwitcher />
            </Container>
          </header>

          <main id="main" tabIndex={-1} className="flex flex-1 flex-col safe-x outline-none">
            {children}
          </main>

          <footer className="border-t border-border safe-x pb-safe">
            <Container className="flex flex-col gap-2 py-8 text-sm text-muted-fg sm:flex-row sm:justify-between">
              <p>© {siteConfig.name}</p>
              <p>{t("footerLocation")}</p>
            </Container>
          </footer>
        </NextIntlClientProvider>
        <PersonJsonLd locale={locale} />
      </body>
    </html>
  );
}
