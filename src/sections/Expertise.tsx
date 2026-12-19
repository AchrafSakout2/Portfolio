import { getTranslations } from "next-intl/server";
import type { ComponentType } from "react";

import { LayoutIcon, ServerIcon, SparklesIcon } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Container, SectionTitle, Tag } from "@/components/ui";
import { getContent } from "@/content";
import type { ExpertiseArea } from "@/content/expertise";
import type { Locale } from "@/i18n/routing";

const icons: Record<ExpertiseArea["id"], ComponentType<{ size?: number }>> = {
  backend: ServerIcon,
  frontend: LayoutIcon,
  ai: SparklesIcon,
};

/** "My expertise": three cards, followed by a quote banner. */
export async function Expertise({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale });
  const { expertise } = getContent(locale);

  return (
    <section id="expertise" aria-labelledby="expertise-title" className="py-24 sm:py-32">
      <Container>
        <SectionTitle
          id="expertise-title"
          eyebrow={t("Sections.expertise.eyebrow")}
          title={t("Sections.expertise.title")}
          highlight={t("Sections.expertise.highlight")}
          intro={t("Sections.expertise.intro")}
        />

        <Stagger as="ul" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {expertise.map((area) => {
            const Icon = icons[area.id];
            return (
              <StaggerItem
                as="li"
                key={area.id}
                className="group relative flex flex-col overflow-hidden rounded-card border border-border bg-surface p-6 transition-[translate,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-surface-2 sm:p-8"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={24} />
                </span>

                <h3 className="mt-6 text-h3 font-semibold">{area.title}</h3>
                <p className="mt-1 font-mono text-sm text-muted-fg">{area.subtitle}</p>

                <p className="mt-4 flex-1 leading-relaxed text-muted-fg">{area.description}</p>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label={area.subtitle}>
                  {area.tags.map((tag) => (
                    <li key={tag}>
                      <Tag>{tag}</Tag>
                    </li>
                  ))}
                </ul>

                {/* Accent underline that grows on hover */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-25 bg-accent transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
                />
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal as="figure" className="mx-auto mt-24 max-w-3xl text-center sm:mt-32">
          <span aria-hidden className="font-display text-6xl leading-none text-accent">
            “
          </span>
          <blockquote className="font-display text-h3 leading-snug font-medium text-balance">
            {t("Quote.text")}
          </blockquote>
          <figcaption className="mt-6 font-mono text-sm text-muted-fg">
            {`— ${t("Quote.author")}`}
          </figcaption>
        </Reveal>
      </Container>
    </section>
  );
}
