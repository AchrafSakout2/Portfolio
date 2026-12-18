import type { Metadata } from "next";
import Image from "next/image";
import { hasLocale, useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";

import { type Locale, routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return hasLocale(routing.locales, locale) ? buildMetadata({ locale }) : {};
}

export default function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations();

  // Rendered inside <main> from the layout: use <section>s, one <h1> per page
  return (
    <section
      aria-labelledby="hero-title"
      className="flex flex-1 flex-col items-center justify-center gap-4 px-5 py-16 text-center"
    >
      <Image src="/brand/logo-mark.webp" alt="" width={96} height={80} priority />
      <p className="font-mono text-sm text-accent">{`// ${t("Nav.home")}`}</p>
      <h1 id="hero-title" className="text-display font-semibold">
        Achraf Sakout
      </h1>
      <p className="text-muted-fg">{t("Home.role")}</p>
    </section>
  );
}
