import "server-only";

import type { Locale } from "@/i18n/routing";

import { education } from "./education";
import { experience } from "./experience";
import { expertise } from "./expertise";
import { profile } from "./profile";
import { projectCategories, projects } from "./projects";
import { skills } from "./skills";
import { getTestimonials } from "./testimonials";
import { pick, type YearMonth } from "./types";

export type { ProjectCategory } from "./projects";
export type { Localized } from "./types";

/** "2025-11" → "nov. 2025" / "Nov 2025". */
export function formatYearMonth(value: YearMonth, locale: Locale): string {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

/** All site content resolved for one locale. Server-only: read in Server Components. */
export function getContent(locale: Locale) {
  const testimonials = getTestimonials();

  return {
    profile: {
      ...profile,
      role: pick(profile.role, locale),
      tagline: pick(profile.tagline, locale),
      location: pick(profile.location, locale),
      languages: profile.languages.map((l) => ({
        name: pick(l.name, locale),
        level: pick(l.level, locale),
      })),
      interests: profile.interests.map((i) => pick(i, locale)),
      stats: profile.stats.map((st) => ({ value: st.value, label: pick(st.label, locale) })),
    },

    expertise: expertise.map((e) => ({
      ...e,
      title: pick(e.title, locale),
      description: pick(e.description, locale),
    })),

    experience: experience.map((x) => ({
      ...x,
      role: pick(x.role, locale),
      client: { name: x.client.name, sector: pick(x.client.sector, locale) },
      location: pick(x.location, locale),
      summary: pick(x.summary, locale),
      highlights: x.highlights.map((h) => pick(h, locale)),
      period: {
        start: formatYearMonth(x.start, locale),
        end: x.end ? formatYearMonth(x.end, locale) : null,
      },
    })),

    skills: skills.map((s) => ({ ...s, label: pick(s.label, locale) })),

    education: education.map((e) => ({
      ...e,
      title: pick(e.title, locale),
      location: e.location ? pick(e.location, locale) : undefined,
    })),

    projectCategories: projectCategories.map((c) => ({
      id: c.id,
      label: pick(c.label, locale),
      count: projects.filter((p) => p.category === c.id).length,
    })),

    projects: projects.map((p) => ({
      ...p,
      sector: pick(p.sector, locale),
      title: pick(p.title, locale),
      summary: pick(p.summary, locale),
      metric: p.metric ? { value: p.metric.value, label: pick(p.metric.label, locale) } : undefined,
      challenge: pick(p.challenge, locale),
      approach: p.approach.map((a) => pick(a, locale)),
      outcome: p.outcome.map((o) => pick(o, locale)),
      role: pick(p.role, locale),
      /** A real (approved or local) testimonial talks about this project. */
      hasTestimonial: testimonials.some((t) => !t.placeholder && t.project === p.slug),
    })),

    testimonials: testimonials.map((t) => ({ ...t, quote: pick(t.quote, locale) })),
  };
}

export type SiteContent = ReturnType<typeof getContent>;
export type ResolvedProject = SiteContent["projects"][number];
export type ResolvedExperience = SiteContent["experience"][number];
