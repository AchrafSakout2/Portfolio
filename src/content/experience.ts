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
        fr: "Refonte UI/UX d'une application de gestion des équipes, des assignations et des tâches, avec pilotage du sprint : temps de chargement réduit de 5 min à 20 s et montée de version d'Angular 11 vers Angular 21 LTS.",
        en: "UI/UX overhaul of a team, assignment and task management app, leading the sprint: load time cut from 5 min to 20 s and Angular upgraded from 11 to 21 LTS.",
      },
      {
        fr: "Évolution de l'application OPTIMO développée en Agile et menée de bout en bout jusqu'à la mise en production, sans aucun bug ni remontée de problème.",
        en: "Led a new OPTIMO feature end to end, built in Agile through to production, with no bugs and no issues reported.",
      },
      {
        fr: "Création d'un skill IA paramétrable (environnement, version, SSO) qui génère les livrables .war de tous les environnements : build ramené de 2 h à 5 min, sans erreur de configuration manuelle.",
        en: "Built a configurable AI skill (environment, version, SSO) that generates the .war deliverables for every environment: build time cut from 2 h to 5 min, with no manual configuration errors.",
      },
      {
        fr: "Triage automatisé des incidents par un agent IA connecté via MCP à ServiceNow et Azure DevOps : qualification des tickets (droits et comptes vers le groupe dédié, anomalies vers les devs), reproduction en recette avec Playwright et création du bug documenté sur Azure DevOps.",
        en: "Automated incident triage with an AI agent connected through MCP to ServiceNow and Azure DevOps: qualifies tickets (access and accounts to the dedicated group, defects to developers), reproduces them in staging with Playwright and files a documented bug in Azure DevOps.",
      },
      {
        fr: "Résolution d'un incident critique de production : analyse jusqu'à la cause racine, puis accompagnement de l'équipe MSP jusqu'à la résolution.",
        en: "Solved a critical production incident: traced it to the root cause, then guided the MSP team through to the fix.",
      },
      {
        fr: "Intégration de l'ERP IBM Maximo et conception d'API REST performantes ; méthodologie TDD et coordination des mises en production avec l'équipe MSP.",
        en: "Integrated the IBM Maximo ERP and designed fast REST APIs; applied TDD and coordinated production releases with the MSP team.",
      },
      {
        fr: "Onboarding de 3 nouvelles recrues, autonomes en 2 semaines, grâce à la documentation que j'ai rédigée depuis mon intégration et aux sessions de KT que j'ai programmées.",
        en: "Onboarded 3 new joiners, autonomous within 2 weeks, thanks to documentation I wrote since joining and KT sessions I scheduled.",
      },
      {
        fr: "Animation des cérémonies Scrum au sein d'une équipe internationale de 13 personnes (France, Inde, Maroc).",
        en: "Ran Scrum ceremonies in an international team of 13 (France, India, Morocco).",
      },
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Angular 21",
      "IBM Maximo",
      "MCP",
      "Playwright",
      "Azure DevOps",
      "ServiceNow",
    ],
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
