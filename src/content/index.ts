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

/** "testimonial-<n>" (1-based position in the slider) for the real testimonial about a project. */
function testimonialAnchor(list: ReturnType<typeof getTestimonials>, slug: string): string | null {
  const index = list.findIndex((t) => !t.placeholder && t.project === slug);
  return index === -1 ? null : `testimonial-${index + 1}`;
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

    education: education
      .filter((e) => !e.hidden)
      .map((e) => ({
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
      /** Anchor of the testimonial about this project ("testimonial-3"), or null. Number only, no name. */
      testimonialAnchor: testimonialAnchor(testimonials, p.slug),
    })),

    testimonials: testimonials.map((t) => ({ ...t, quote: pick(t.quote, locale) })),
  };
}

export type SiteContent = ReturnType<typeof getContent>;

/** Slugs of all case studies (static params for /projects/[slug]). */
export const projectSlugs = projects.map((p) => p.slug);

/** One resolved case study with its neighbours (wraps around), or null if the slug is unknown. */
export function getProject(locale: Locale, slug: string) {
  const content = getContent(locale);
  const all = content.projects;
  const index = all.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  const neighbour = (i: number) => {
    const p = all[(i + all.length) % all.length];
    return { slug: p.slug, title: p.title };
  };
  return {
    project: all[index],
    prev: neighbour(index - 1),
    next: neighbour(index + 1),
    categoryLabel: content.projectCategories.find((c) => c.id === all[index].category)?.label ?? "",
  };
}

/** Everything a case study view needs (serializable, so it can be passed to the client modal). */
export type ProjectView = NonNullable<ReturnType<typeof getProject>>;

/** All case studies, resolved for one locale, in display order. */
export function getProjectViews(locale: Locale): ProjectView[] {
  return projectSlugs.map((slug) => getProject(locale, slug)!);
}
