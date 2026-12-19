import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";

import { Container, SectionTitle } from "@/components/ui";
import { Contact } from "@/sections/Contact";
import { Experience } from "@/sections/Experience";
import { Expertise } from "@/sections/Expertise";
import { Hero } from "@/sections/Hero";
import { Work } from "@/sections/Work";
import { type Locale, routing } from "@/i18n/routing";
import { type SectionId, sections } from "@/lib/nav";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return hasLocale(routing.locales, locale) ? buildMetadata({ locale }) : {};
}

// Page order = nav order (lib/nav.ts). Sections not built yet render a placeholder.
const builtSections = ["home", "expertise", "work", "experience", "contact"] as const;
type StubId = Exclude<SectionId, (typeof builtSections)[number]>;
const stubSections = sections.filter(
  (id): id is StubId => !(builtSections as readonly SectionId[]).includes(id),
);

export default function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations();

  // Rendered inside <main> from the layout: use <section>s, one <h1> per page
  return (
    <>
      <Hero locale={locale as Locale} />
      <Expertise locale={locale as Locale} />
      <Work locale={locale as Locale} />
      <Experience locale={locale as Locale} />

      {/* Placeholders so navigation works; each is built in its own issue */}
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

      <Contact locale={locale as Locale} />
    </>
  );
}
