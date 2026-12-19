import { getTranslations } from "next-intl/server";

import { Reveal } from "@/components/motion/Reveal";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { Container, SectionTitle } from "@/components/ui";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";

/**
 * "What people say". Real testimonials come from the git-ignored local file (name + short
 * rewrite only) until each person agrees; otherwise placeholders. Hidden when the list is empty.
 */
export async function Testimonials({ locale }: { locale: Locale }) {
  const { testimonials } = getContent(locale);
  if (testimonials.length === 0) return null;
  const t = await getTranslations({ locale, namespace: "Sections.testimonials" });

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="py-24 sm:py-32">
      <Container>
        <SectionTitle
          id="testimonials-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          highlight={t("highlight")}
          intro={t("intro")}
        />
        <Reveal>
          <TestimonialsCarousel
            // Only what the card shows: name and quote (no id, role, company or project)
            items={testimonials.map((item) => ({
              name: item.name,
              quote: item.quote,
              placeholder: item.placeholder,
            }))}
          />
        </Reveal>
      </Container>
    </section>
  );
}
