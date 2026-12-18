import type { Metadata } from "next";
import Image from "next/image";
import { hasLocale, useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";

import { Container, SectionTitle } from "@/components/ui";
import { type Locale, routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return hasLocale(routing.locales, locale) ? buildMetadata({ locale }) : {};
}

// Order on the page. "testimonials" is a section but not a nav item (like the reference site).
const stubSections = ["expertise", "work", "experience", "testimonials", "contact"] as const;

export default function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations();

  // Rendered inside <main> from the layout: use <section>s, one <h1> per page
  return (
    <>
      <section
        id="home"
        aria-labelledby="hero-title"
        className="flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center gap-4 px-5 py-16 text-center"
      >
        <Image src="/brand/logo-mark.webp" alt="" width={96} height={80} priority />
        <p className="font-mono text-sm text-accent">{`// ${t("Nav.home")}`}</p>
        <h1 id="hero-title" className="text-display font-semibold">
          Achraf Sakout
        </h1>
        <p className="text-muted-fg">{t("Home.role")}</p>
      </section>

      {/* Placeholders so navigation works; each is built in its own issue (#7–#12) */}
      {stubSections.map((id) => (
        <section key={id} id={id} aria-labelledby={`${id}-title`} className="py-24 sm:py-32">
          <Container>
            <SectionTitle
              id={`${id}-title`}
              eyebrow={t(`Sections.${id}.eyebrow`)}
              title={t(`Sections.${id}.title`)}
              highlight={t(`Sections.${id}.highlight`)}
              intro={t("Sections.comingSoon")}
            />
            <div className="h-[40vh] rounded-card border border-dashed border-border" />
          </Container>
        </section>
      ))}
    </>
  );
}
