import "server-only";

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import type { Localized } from "./types";

/**
 * A testimonial shows the person's NAME ONLY (no role, company or other details)
 * and a short rewrite of what they said about the work, never a copy of an email.
 */
export type Testimonial = {
  id: string;
  name: string;
  quote: Localized;
  /** Slug of the case study this testimonial is about, if any (links "Read the testimonial"). */
  project?: string;
  /** True for the generic entries shown until real testimonials are approved. */
  placeholder?: boolean;
};

/** Committed fallback. Shown only when no local file exists. */
const placeholderTestimonials: Testimonial[] = [
  {
    id: "placeholder-1",
    name: "Nom Prénom",
    placeholder: true,
    quote: {
      fr: "Témoignage à venir : un court retour sur notre collaboration.",
      en: "Testimonial coming soon: a short note about working together.",
    },
  },
  {
    id: "placeholder-2",
    name: "Nom Prénom",
    placeholder: true,
    quote: {
      fr: "Témoignage à venir : un court retour sur notre collaboration.",
      en: "Testimonial coming soon: a short note about working together.",
    },
  },
];

/**
 * Real testimonials live in `src/content/testimonials.local.json` (git-ignored)
 * until each person has agreed to be quoted publicly. Same shape as `Testimonial[]`.
 */
const LOCAL_FILE = join(process.cwd(), "src/content/testimonials.local.json");

function isTestimonialList(value: unknown): value is Testimonial[] {
  return (
    Array.isArray(value) &&
    value.every(
      (t) =>
        typeof t?.id === "string" &&
        typeof t?.name === "string" &&
        typeof t?.quote?.fr === "string" &&
        typeof t?.quote?.en === "string" &&
        (t?.project === undefined || typeof t.project === "string"),
    )
  );
}

/** Read at build time (sync on purpose: static rendering, no request-time I/O). */
export function getTestimonials(): Testimonial[] {
  if (!existsSync(LOCAL_FILE)) return placeholderTestimonials;
  const parsed: unknown = JSON.parse(readFileSync(LOCAL_FILE, "utf8"));
  if (!isTestimonialList(parsed)) {
    throw new Error("testimonials.local.json does not match the Testimonial[] shape");
  }
  return parsed;
}
