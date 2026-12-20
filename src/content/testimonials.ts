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

/**
 * Published testimonials, in slider order. Each person agreed to be quoted (name only, short
 * rewrite of what they said). `project` links the matching case study ("Read the testimonial").
 */
const approvedTestimonials: Testimonial[] = [
  {
    id: "abdessamad-harmak",
    name: "Abdessamad Harmak",
    quote: {
      fr: "Une analyse décisive : la cause racine a été identifiée, puis l'équipe MSP accompagnée jusqu'à la résolution. Un diagnostic de grande qualité, une vraie maîtrise du sujet et un engagement jusqu'au bout. Cette intervention a clairement fait la différence.",
      en: "A decisive analysis: the root cause was found, then the MSP team was guided all the way to the fix. A high-quality diagnosis, real command of the subject and commitment to the end. This intervention clearly made the difference.",
    },
    project: "production-incident-root-cause",
  },
  {
    id: "mehdi-ben-salah",
    name: "Mehdi Ben Salah",
    quote: {
      fr: "Une mise en production réussie, sans aucune anomalie, portée par une grande expertise technique, une maîtrise totale des sujets et une vraie efficacité pendant le déploiement.",
      en: "A successful go-live with zero defects, driven by strong technical expertise, complete command of every topic and real efficiency during the deployment.",
    },
    project: "zero-incident-major-release",
  },
  {
    id: "adlen-abdelaziz",
    name: "Adlen Abdelaziz",
    quote: {
      fr: "Une implication remarquable, toujours force de proposition et prêt à prendre des initiatives. Les nombreuses améliorations en dynamisme, en ergonomie et en expérience utilisateur nous ont agréablement surpris.",
      en: "Remarkable involvement, always proactive and ready to take the initiative. The many improvements in responsiveness, usability and user experience pleasantly surprised us.",
    },
    project: "asset-management-ux-overhaul",
  },
  {
    id: "issam-bammou",
    name: "Issam Bammou",
    quote: {
      fr: "Une personne très agréable, professionnelle et compétente, avec qui il est facile de travailler. Toujours de l'implication et du sérieux, même dans un contexte complexe.",
      en: "A very pleasant, professional and skilled person who is easy to work with. Always involved and serious, even in a complex context.",
    },
  },
  {
    id: "taha-ziat",
    name: "Taha Ziat",
    quote: {
      fr: "Toujours très réactif et compétent : un vrai plaisir de travailler ensemble.",
      en: "Always very responsive and skilled: a real pleasure to work together.",
    },
  },
  {
    id: "youssef-moujib",
    name: "Youssef Moujib",
    quote: {
      fr: "J'ai particulièrement apprécié la disponibilité, la réactivité et l'implication sur tous les sujets que nous avons traités ensemble.",
      en: "I particularly appreciated the availability, responsiveness and involvement on every topic we worked on together.",
    },
  },
];

/**
 * Optional local override: `src/content/testimonials.local.json` (git-ignored, same shape) replaces
 * the list above on this machine only. Use it to preview new testimonials until the person agrees
 * to be quoted; then move them into `approvedTestimonials`.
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
  if (!existsSync(LOCAL_FILE)) return approvedTestimonials;
  const parsed: unknown = JSON.parse(readFileSync(LOCAL_FILE, "utf8"));
  if (!isTestimonialList(parsed)) {
    throw new Error("testimonials.local.json does not match the Testimonial[] shape");
  }
  return parsed;
}
