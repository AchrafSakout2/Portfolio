import { getTranslations } from "next-intl/server";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Container, SectionTitle, Tag } from "@/components/ui";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

/** "Professional experience": vertical timeline, then education and languages / interests. */
export async function Experience({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Sections.experience" });
  const { experience, education, profile } = getContent(locale);

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-24 sm:py-32">
      <Container>
        <SectionTitle
          id="experience-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          highlight={t("highlight")}
          intro={t("intro")}
        />

        <ol aria-label={t("timeline")} className="relative">
          {experience.map((job, i) => {
            const current = job.end === null;
            return (
              <Reveal
                as="li"
                key={job.id}
                className="group relative grid gap-4 pb-12 pl-8 last:pb-0 lg:grid-cols-[12.5rem_1fr] lg:gap-10 lg:pl-0"
              >
                {/* Rail: from this dot down to the next item (not drawn below the last one) */}
                <span
                  aria-hidden
                  className="absolute top-3 bottom-0 left-[7px] w-px bg-linear-to-b from-accent/60 to-border group-last:hidden lg:left-[calc(12.5rem+1.25rem)]"
                />
                {/* Dot: filled and pulsing for the current role */}
                <span
                  aria-hidden
                  className="absolute top-1 left-0 flex size-[15px] items-center justify-center lg:left-[calc(12.5rem+1.25rem-7px)]"
                >
                  {current && (
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/50" />
                  )}
                  <span
                    className={cn(
                      "relative inline-flex size-[15px] rounded-full border-2 border-accent",
                      current ? "bg-accent" : "bg-bg",
                    )}
                  />
                </span>

                <div className="font-mono text-sm lg:pt-0.5 lg:text-right">
                  <p className="text-accent">
                    <time dateTime={job.start}>{job.period.start}</time>
                    {" – "}
                    {job.end ? <time dateTime={job.end}>{job.period.end}</time> : t("present")}
                  </p>
                  <p className="mt-1 text-muted-fg">{job.location}</p>
                </div>

                <article
                  className={cn(
                    "rounded-card border border-border bg-surface p-5 transition-colors duration-300 hover:border-accent/60 sm:p-8",
                    i === 0 && "border-accent/40",
                  )}
                >
                  <h3 className="text-h3 font-semibold">{job.role}</h3>
                  <p className="mt-2 text-fg">
                    <span className="font-semibold">{job.company}</span>
                    <span className="text-muted-fg">{` · ${t("client")} `}</span>
                    <span className="font-semibold">{job.client.name}</span>
                    <span className="text-muted-fg">{` (${job.client.sector})`}</span>
                  </p>
                  <p className="mt-4 leading-relaxed text-muted-fg">{job.summary}</p>

                  <ul className="mt-6 grid gap-3">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-3 leading-relaxed">
                        <span aria-hidden className="mt-0.5 text-accent">
                          ▹
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={t("stack")}>
                    {job.stack.map((tech) => (
                      <li key={tech}>
                        <Tag>{tech}</Tag>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </ol>

        <Stagger className="mt-20 grid gap-6 sm:mt-24 md:grid-cols-2">
          <StaggerItem className="rounded-card border border-border bg-surface p-5 sm:p-8">
            <h3 className="text-h3 font-semibold">{t("education")}</h3>
            <ul className="mt-6 grid gap-6">
              {education.map((item) => (
                <li key={item.id} className="border-l-2 border-accent/60 pl-4">
                  <p className="font-mono text-xs text-accent">
                    {`${t(item.kind)} · ${item.period}`}
                  </p>
                  <p className="mt-1 font-semibold">{item.title}</p>
                  <p className="mt-1 text-sm text-muted-fg">
                    {item.location ? `${item.school} · ${item.location}` : item.school}
                  </p>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem className="rounded-card border border-border bg-surface p-5 sm:p-8">
            <h3 className="text-h3 font-semibold">{t("languages")}</h3>
            <dl className="mt-6 grid gap-3">
              {profile.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-baseline justify-between gap-4 border-b border-border pb-3"
                >
                  <dt className="font-semibold">{lang.name}</dt>
                  <dd className="font-mono text-sm text-muted-fg">{lang.level}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 font-mono text-xs text-accent">{t("interests")}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <li key={interest}>
                  <Tag>{interest}</Tag>
                </li>
              ))}
            </ul>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}
