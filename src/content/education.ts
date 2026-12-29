import type { Localized } from "./types";

export type EducationItem = {
  id: string;
  kind: "degree" | "certification";
  title: Localized;
  school: string;
  location?: Localized;
  period: string;
  /** Kept in the data but not shown on the site (remove the flag to show it again). */
  hidden?: boolean;
};

export const education: EducationItem[] = [
  {
    id: "aws-cloud-practitioner",
    kind: "certification",
    title: { fr: "Formation AWS Cloud Practitioner", en: "AWS Cloud Practitioner training" },
    school: "Amazon Web Services · Coursera",
    period: "2026",
    // Hidden for now (2026-12-29)
    hidden: true,
  },
  {
    id: "emsi-engineering",
    kind: "degree",
    title: {
      fr: "Diplôme d'Ingénieur en Informatique et Réseaux (option MIAGE)",
      en: "Engineering degree in Computer Science & Networks (MIAGE track)",
    },
    school: "EMSI · École Marocaine des Sciences de l'Ingénieur",
    location: { fr: "Casablanca", en: "Casablanca" },
    period: "2021 – 2022",
  },
];
