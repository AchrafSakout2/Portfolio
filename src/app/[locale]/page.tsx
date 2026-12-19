import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";

import { Contact } from "@/sections/Contact";
import { Experience } from "@/sections/Experience";
import { Expertise } from "@/sections/Expertise";
import { Hero } from "@/sections/Hero";
import { Testimonials } from "@/sections/Testimonials";
import { Work } from "@/sections/Work";
import { type Locale, routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return hasLocale(routing.locales, locale) ? buildMetadata({ locale }) : {};
}

export default function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);

  // Rendered inside <main> from the layout: use <section>s, one <h1> per page.
  // Same order as the navigation (lib/nav.ts).
  return (
    <>
      <Hero locale={locale as Locale} />
      <Expertise locale={locale as Locale} />
      <Work locale={locale as Locale} />
      <Experience locale={locale as Locale} />
      <Testimonials locale={locale as Locale} />
      <Contact locale={locale as Locale} />
    </>
  );
}
