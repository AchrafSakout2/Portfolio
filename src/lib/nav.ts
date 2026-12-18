/** One-page sections, in order. Each id is a section `id` on the home page and a key in `messages.Nav`. */
export const sections = [
  "home",
  "expertise",
  "work",
  "experience",
  "testimonials",
  "contact",
] as const;

export type SectionId = (typeof sections)[number];

/** Locale-aware href to a home-page section (works from any page). */
export function sectionHref(id: SectionId): string {
  return id === "home" ? "/" : `/#${id}`;
}
