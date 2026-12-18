import type { Localized } from "./types";

export const profile = {
  name: "Achraf Sakout",
  firstName: "Achraf",
  role: {
    fr: "Développeur Full Stack Senior",
    en: "Senior Full Stack Developer",
  } satisfies Localized,
  stackLine: "Java · Spring Boot · Angular",
  tagline: {
    fr: "Je conçois et fais évoluer des applications métier critiques, du back-end Java/Spring aux interfaces Angular, et j'automatise ce qui ralentit les équipes grâce à l'IA.",
    en: "I build and evolve business-critical applications, from Java/Spring back ends to Angular front ends, and I use AI to automate what slows teams down.",
  } satisfies Localized,
  location: {
    fr: "Casablanca, Maroc",
    en: "Casablanca, Morocco",
  } satisfies Localized,
  /** Headline figures shown in the hero. */
  stats: [
    {
      value: "4+",
      label: { fr: "ans d'expérience full stack", en: "years of full stack experience" },
    },
    {
      value: "2",
      label: { fr: "grands comptes internationaux", en: "major international clients" },
    },
    {
      value: "2h → 5min",
      label: { fr: "de build grâce à un skill IA", en: "build time with an AI skill" },
    },
  ] satisfies { value: string; label: Localized }[],
  /** Companies named in the hero strip (text only, no logos). */
  clients: ["Capgemini", "SUEZ", "HSBC"],
  /** Shown on the site (obfuscated in the UI). No phone number, on purpose. */
  email: "achrafsakout27@gmail.com",
  social: {
    linkedin: "https://www.linkedin.com/in/achraf-sakout",
    github: "https://github.com/AchrafSakout2",
  },
  languages: [
    { name: { fr: "Français", en: "French" }, level: { fr: "Courant", en: "Fluent" } },
    { name: { fr: "Anglais", en: "English" }, level: { fr: "Intermédiaire", en: "Intermediate" } },
  ] satisfies { name: Localized; level: Localized }[],
  interests: [
    { fr: "Intelligence artificielle", en: "Artificial intelligence" },
    { fr: "Impression 3D", en: "3D printing" },
    { fr: "Conception 3D", en: "3D design" },
  ] satisfies Localized[],
} as const;
