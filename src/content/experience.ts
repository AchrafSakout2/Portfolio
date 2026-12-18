import type { Localized, YearMonth } from "./types";

export type Experience = {
  id: string;
  role: Localized;
  company: string;
  client: { name: string; sector: Localized };
  start: YearMonth;
  /** `null` = current position. */
  end: YearMonth | null;
  location: Localized;
  summary: Localized;
  highlights: Localized[];
  stack: string[];
};

/** Most recent first. */
export const experience: Experience[] = [
  {
    id: "capgemini-suez",
    role: { fr: "Développeur Full Stack Senior", en: "Senior Full Stack Developer" },
    company: "Capgemini",
    client: {
      name: "SUEZ",
      sector: { fr: "Gestion de l'eau et des déchets", en: "Water & waste management" },
    },
    start: "2025-11",
    end: null,
    location: { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
    summary: {
      fr: "Développements full stack d'applications critiques multi-sites en environnement Agile (Java, Spring Boot, Angular).",
      en: "Full stack development of business-critical, multi-site applications in an Agile setting (Java, Spring Boot, Angular).",
    },
    highlights: [
      {
        fr: "Création d'un skill IA paramétrable (environnement, version, SSO) qui génère les livrables .war de tous les environnements : build ramené de 2 h à 5 min, sans erreur de configuration manuelle.",
        en: "Built a configurable AI skill (environment, version, SSO) that generates the .war deliverables for every environment: build time cut from 2 h to 5 min, with no manual configuration errors.",
      },
      {
        fr: "Automatisation du triage des incidents via MCP (ServiceNow + Playwright) : tri demandes / anomalies, reproduction en recette, création du bug qualifié dans Azure DevOps (étapes + capture) et mise à jour de ServiceNow.",
        en: "Automated incident triage through MCP (ServiceNow + Playwright): sorting requests from defects, reproducing in staging, filing a qualified bug in Azure DevOps (steps + screenshot) and updating ServiceNow.",
      },
      {
        fr: "Intégration de l'ERP IBM Maximo et conception d'API REST performantes pour la synchronisation des données de gestion d'actifs.",
        en: "Integrated the IBM Maximo ERP and designed fast REST APIs to keep asset-management data in sync.",
      },
      {
        fr: "Coordination des mises en production avec l'hébergeur (MSP), méthodologie TDD et documentation technique.",
        en: "Coordinated production releases with the hosting provider (MSP), applied TDD and wrote technical documentation.",
      },
      {
        fr: "Animation des cérémonies Scrum et coordination en mode offshore.",
        en: "Ran Scrum ceremonies and coordinated work in an offshore setup.",
      },
    ],
    stack: ["Java", "Spring Boot", "Angular", "IBM Maximo", "MCP", "Azure DevOps", "ServiceNow"],
  },
  {
    id: "capgemini-hsbc",
    role: { fr: "Développeur Full Stack", en: "Full Stack Developer" },
    company: "Capgemini",
    client: {
      name: "HSBC",
      sector: { fr: "Banque", en: "Banking" },
    },
    start: "2022-11",
    end: "2025-11",
    location: { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
    summary: {
      fr: "Applications web B2B/B2C internationales en architecture microservices (Java / Spring Boot / JEE) et interfaces Angular.",
      en: "International B2B/B2C web applications on a microservice architecture (Java / Spring Boot / JEE) with Angular front ends.",
    },
    highlights: [
      {
        fr: "Refactoring de code legacy (Java / Angular) et revues de code pour améliorer performance et maintenabilité.",
        en: "Refactored legacy code (Java / Angular) and ran code reviews to improve performance and maintainability.",
      },
      {
        fr: "Contribution aux projets stratégiques de rebranding applicatif.",
        en: "Contributed to strategic application rebranding projects.",
      },
      {
        fr: "Maintenance applicative (TMA) : diagnostic et correction priorisée des anomalies critiques de production.",
        en: "Application maintenance: diagnosed and fixed critical production defects by priority.",
      },
      {
        fr: "Équipes distribuées France / Maroc en Agile / Scrum ; mentorat des nouvelles recrues et des stagiaires.",
        en: "Distributed France / Morocco teams in Agile / Scrum; mentored new hires and interns.",
      },
    ],
    stack: ["Java", "Spring Boot", "JEE", "Microservices", "Angular", "WebSphere"],
  },
];
