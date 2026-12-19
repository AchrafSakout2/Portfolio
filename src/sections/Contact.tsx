import { getTranslations } from "next-intl/server";
import type { ComponentType } from "react";

import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { EmailCopy } from "@/components/EmailCopy";
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Container, SectionTitle } from "@/components/ui";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";
import { encodeEmail } from "@/lib/obfuscate";

type Social = {
  id: "linkedin" | "github";
  label: string;
  href: string;
  Icon: ComponentType<{ size?: number }>;
};

/** "Let's work together": availability, email (obfuscated, copyable) and social profiles. */
export async function Contact({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Sections.contact" });
  const { profile } = getContent(locale);

  const socials: Social[] = [
    { id: "linkedin", label: "LinkedIn", href: profile.social.linkedin, Icon: LinkedInIcon },
    { id: "github", label: "GitHub", href: profile.social.github, Icon: GitHubIcon },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 sm:py-32">
      <Container>
        <Reveal className="relative isolate overflow-clip rounded-card border border-border bg-surface px-5 py-12 sm:px-12 sm:py-16 lg:px-16">
          {/* Decorative background */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-60" />
          <div aria-hidden className="absolute -top-24 -right-24 -z-10 size-96 glow-accent" />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-xs text-accent">
                <span aria-hidden className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/60" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                {t("available")}
              </p>

              <SectionTitle
                id="contact-title"
                eyebrow={t("eyebrow")}
                title={t("title")}
                highlight={t("highlight")}
                intro={t("text")}
                className="mt-8 mb-0!"
              />

              <p className="mt-6 font-mono text-sm text-muted-fg">
                {`${t("location")} ${profile.location}`}
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-4 lg:col-span-5">
              <EmailCopy encoded={encodeEmail(profile.email)} />

              <ul
                className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1"
                aria-label={t("social")}
              >
                {socials.map(({ id, label, href, Icon }) => (
                  <li key={id}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-11 items-center gap-4 rounded-2xl border border-border bg-bg p-4 transition-colors hover:border-accent"
                    >
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                        <Icon size={20} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold group-hover:text-accent">{label}</span>
                        <span className="block text-sm text-muted-fg">{t(id)}</span>
                      </span>
                      <ArrowUpRightIcon
                        size={18}
                        className="shrink-0 text-muted-fg transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      />
                      <span className="sr-only">{`(${t("newTab")})`}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-10 sm:mt-16 sm:pt-12">
            <ContactForm />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
