import type { Localized } from "./types";

export type ProjectCategory = "fullstack" | "ai" | "delivery";

export const projectCategories: { id: ProjectCategory; label: Localized }[] = [
  { id: "fullstack", label: { fr: "Full Stack", en: "Full Stack" } },
  { id: "ai", label: { fr: "IA & Automatisation", en: "AI & Automation" } },
  { id: "delivery", label: { fr: "Production & Delivery", en: "Production & Delivery" } },
];

/** Decorative illustration (rendered with alt=""), dimensions of the file in /public. */
export type ProjectImage = { src: string; width: number; height: number };

/** `file` = basename in /public/projects; bump a suffix (-v2) when replacing an image, to bust caches. */
const img = (file: string, width: number, height: number): ProjectImage => ({
  src: `/projects/${file}.webp`,
  width,
  height,
});

export type Project = {
  slug: string;
  category: ProjectCategory;
  featured?: boolean;
  /** Client named by sector only, unless approved otherwise. */
  sector: Localized;
  /** Short code shown instead of the sector, with the sector in a tooltip (e.g. "UVE"). */
  sectorCode?: string;
  year: string;
  title: Localized;
  summary: Localized;
  /** One headline figure for the card, e.g. "2h → 5min". */
  metric?: { value: string; label: Localized };
  challenge: Localized;
  approach: Localized[];
  outcome: Localized[];
  role: Localized;
  stack: string[];
  /** Optional abstract illustration in /public/projects. No screenshots of internal client apps. */
  image?: ProjectImage;
};

/** Case studies, in display order. */
export const projects: Project[] = [
  {
    slug: "asset-management-ux-overhaul",
    image: img("asset-management-ux-overhaul-v2", 1200, 1500),
    category: "fullstack",
    featured: true,
    sector: { fr: "Eau & déchets", en: "Water & waste" },
    sectorCode: "UVE",
    year: "2026",
    title: {
      fr: "Refonte UI & UX d'une application de gestion des équipes, assignations et tâches",
      en: "UI & UX overhaul of a team, assignment and task management app",
    },
    summary: {
      fr: "Refonte d'une application métier de gestion des équipes, des assignations et des tâches, connectée à IBM Maximo : temps de chargement passé de 5 minutes à 20 secondes, montée de version d'Angular 11 vers Angular 21 LTS, et un sprint piloté de bout en bout.",
      en: "Redesigning a business app for managing teams, assignments and tasks, connected to IBM Maximo: load time cut from 5 minutes to 20 seconds, an upgrade from Angular 11 to Angular 21 LTS, and a sprint led end to end.",
    },
    metric: { value: "5min → 20s", label: { fr: "temps de chargement", en: "load time" } },
    challenge: {
      fr: "L'application de gestion des équipes, des assignations et des tâches, utilisée au quotidien, était jugée lente et peu intuitive, sur une base Angular 11. Elle devait évoluer sans interrompre l'activité.",
      en: "The team, assignment and task management app, used every day, was seen as slow and unintuitive, on an Angular 11 codebase. It had to evolve without disrupting operations.",
    },
    approach: [
      {
        fr: "Pilotage du sprint en plus du développement.",
        en: "Led the sprint on top of the development work.",
      },
      {
        fr: "Montée de version d'Angular 11 vers Angular 21 (LTS).",
        en: "Upgraded Angular from version 11 to 21 (LTS).",
      },
      {
        fr: "Propositions d'amélioration et prises d'initiative au-delà du backlog.",
        en: "Proposed improvements and took initiative beyond the backlog.",
      },
      {
        fr: "Optimisation des échanges front / back et des API REST vers Maximo.",
        en: "Optimised front/back exchanges and the REST APIs to Maximo.",
      },
      {
        fr: "Refonte de l'ergonomie des écrans et du dynamisme de l'interface de l'application.",
        en: "Reworked the usability of the app's screens and the responsiveness of its UI.",
      },
      {
        fr: "Montée en compétence des nouvelles recrues grâce à la documentation que j'ai rédigée moi-même depuis mon intégration sur le projet, mise à jour au fur et à mesure, et aux sessions de KT (transfert de connaissances) que j'ai programmées.",
        en: "Onboarded new joiners with documentation I wrote myself from the day I joined the project and kept up to date along the way, plus knowledge-transfer (KT) sessions I scheduled.",
      },
    ],
    outcome: [
      {
        fr: "Temps de chargement de l'application ramené de 5 minutes à 20 secondes.",
        en: "App load time cut from 5 minutes to 20 seconds.",
      },
      {
        fr: "Application passée d'Angular 11 à Angular 21 LTS.",
        en: "App moved from Angular 11 to Angular 21 LTS.",
      },
      {
        fr: "Onboarding accéléré grâce à cette documentation et aux KT : 3 nouvelles recrues pleinement autonomes en 2 semaines, et opérationnelles sur les vrais sujets du projet.",
        en: "Faster onboarding thanks to this documentation and the KT sessions: 3 new joiners fully autonomous within 2 weeks and working on real project tasks.",
      },
      {
        fr: "Le client a salué les nombreuses améliorations en dynamisme, ergonomie et expérience utilisateur.",
        en: "The client praised the many improvements in responsiveness, usability and user experience.",
      },
    ],
    role: {
      fr: "Développeur Full Stack et pilote du sprint, équipe internationale de 13 (France, Inde, Maroc)",
      en: "Full Stack Developer and sprint lead, international team of 13 (France, India, Morocco)",
    },
    stack: ["Angular 21", "TypeScript", "Java", "Spring Boot", "IBM Maximo", "REST"],
  },
  {
    slug: "ai-build-skill",
    image: img("ai-build-skill", 1000, 1500),
    category: "ai",
    featured: true,
    sector: { fr: "Eau & déchets", en: "Water & waste" },
    sectorCode: "UVE",
    year: "2026",
    title: {
      fr: "Skill IA de génération des livrables",
      en: "AI skill for build deliverables",
    },
    summary: {
      fr: "Un skill IA paramétrable qui produit les .war de chaque environnement (DEV, recette, préprod, prod) en quelques minutes, sans erreur manuelle.",
      en: "A configurable AI skill that produces the .war for every environment (DEV, staging, pre-prod, prod) in minutes, with no manual errors.",
    },
    metric: { value: "2h → 5min", label: { fr: "temps de build", en: "build time" } },
    challenge: {
      fr: "Générer les livrables multi-environnements prenait environ 2 heures de manipulations manuelles, avec un risque d'erreurs de configuration.",
      en: "Producing multi-environment deliverables took around 2 hours of manual steps, with a real risk of configuration mistakes.",
    },
    approach: [
      {
        fr: "Skill Claude Code paramétré par environnement, version et SSO.",
        en: "Claude Code skill parameterised by environment, version and SSO.",
      },
      {
        fr: "Configuration de chaque environnement centralisée et vérifiée automatiquement.",
        en: "Per-environment configuration centralised and checked automatically.",
      },
      {
        fr: "Déploiement volontairement laissé manuel, conformément à la gouvernance métier.",
        en: "Deployment deliberately kept manual, in line with business governance.",
      },
    ],
    outcome: [
      { fr: "Build ramené de 2 h à 5 min.", en: "Build time cut from 2 h to 5 min." },
      {
        fr: "Plus d'erreurs de configuration manuelles.",
        en: "No more manual configuration errors.",
      },
    ],
    role: { fr: "Conception et réalisation", en: "Design and implementation" },
    stack: ["Claude Code", "AI skills", "Java", "Maven", "WAR"],
  },
  {
    slug: "zero-incident-major-release",
    image: img("zero-incident-major-release", 1200, 1600),
    category: "delivery",
    sector: { fr: "Eau & déchets", en: "Water & waste" },
    sectorCode: "UVE",
    year: "2026",
    title: {
      fr: "Évolution d'OPTIMO livrée sans incident",
      en: "OPTIMO feature shipped with zero incidents",
    },
    summary: {
      fr: "Une évolution de l'application OPTIMO, développée en agile et menée de bout en bout, du démarrage jusqu'à la livraison en production, sans aucun bug ni remontée de problème.",
      en: "A new feature for the OPTIMO application, built in agile and led end to end, from kick-off to production, with no bugs and no issues reported.",
    },
    metric: { value: "0", label: { fr: "bug en production", en: "production bugs" } },
    challenge: {
      fr: "Faire évoluer OPTIMO, une application utilisée au quotidien par les équipes terrain, sans introduire de régression ni perturber l'activité.",
      en: "Evolving OPTIMO, an app field teams use every day, without introducing regressions or disrupting operations.",
    },
    approach: [
      {
        fr: "Développement de l'évolution en agile, sprint après sprint.",
        en: "Built the feature in agile, sprint after sprint.",
      },
      {
        fr: "Pilotage du sujet du départ jusqu'à la livraison en production.",
        en: "Drove the work from the start through to the production release.",
      },
      {
        fr: "Assistance technique pendant la mise en production.",
        en: "Provided technical support during the go-live.",
      },
    ],
    outcome: [
      {
        fr: "Livrée en production sans aucun bug.",
        en: "Shipped to production with zero bugs.",
      },
      {
        fr: "Aucune remontée de problème après la mise en production.",
        en: "No issues reported after the release.",
      },
    ],
    role: {
      fr: "Développeur Full Stack, responsable de l'évolution de bout en bout",
      en: "Full Stack Developer, owned the feature end to end",
    },
    stack: ["Java", "Spring Boot", "Angular", "IBM Maximo"],
  },
  {
    slug: "ai-bug-triage",
    image: img("ai-bug-triage", 1200, 900),
    category: "ai",
    sector: { fr: "Eau & déchets", en: "Water & waste" },
    sectorCode: "UVE",
    year: "2026",
    title: {
      fr: "Triage automatisé des incidents ServiceNow",
      en: "Automated ServiceNow incident triage",
    },
    summary: {
      fr: "Un agent IA connecté à ServiceNow et Azure DevOps via MCP : à la réception d'un ticket, il le qualifie, tente de reproduire le bug en recette avec Playwright et crée un bug documenté sur Azure DevOps pour l'équipe de développement.",
      en: "An AI agent connected to ServiceNow and Azure DevOps through MCP: when a ticket comes in, it qualifies it, tries to reproduce the bug in staging with Playwright and files a documented bug in Azure DevOps for the development team.",
    },
    challenge: {
      fr: "Les tickets faisaient des allers-retours entre équipes avant d'être qualifiés : demandes d'accès et anomalies mélangées, reproductions incomplètes.",
      en: "Tickets bounced between teams before being qualified: access requests mixed with defects, incomplete reproductions.",
    },
    approach: [
      {
        fr: "À la réception d'un ticket ServiceNow, l'agent le qualifie : demande de droits ou de création de compte (affectée au groupe dédié) ou anomalie (pour l'équipe de développement).",
        en: "When a ServiceNow ticket comes in, the agent qualifies it: rights or account-creation request (sent to the dedicated group) or defect (for the development team).",
      },
      {
        fr: "Pour une anomalie, il tente de reproduire le bug en environnement de recette avec Playwright, un outil de test dans le navigateur.",
        en: "For a defect, it tries to reproduce the bug in the staging environment with Playwright, a browser testing tool.",
      },
      {
        fr: "Il crée ensuite le bug dans Azure DevOps avec les étapes de reproduction et, si possible, une capture d'écran.",
        en: "It then files the bug in Azure DevOps with the reproduction steps and, when possible, a screenshot.",
      },
    ],
    outcome: [
      {
        fr: "Chaque ticket arrive directement dans la bonne équipe, sans allers-retours.",
        en: "Every ticket goes straight to the right team, with no back-and-forth.",
      },
      {
        fr: "Les bugs arrivent dans le backlog déjà reproduits et documentés.",
        en: "Bugs reach the backlog already reproduced and documented.",
      },
    ],
    role: { fr: "Conception et réalisation", en: "Design and implementation" },
    stack: ["MCP", "ServiceNow", "Azure DevOps", "Playwright", "Claude Code"],
  },
  {
    slug: "production-incident-root-cause",
    image: img("production-incident-root-cause", 1200, 1200),
    category: "delivery",
    sector: { fr: "Eau & déchets", en: "Water & waste" },
    sectorCode: "UVE",
    year: "2026",
    title: {
      fr: "Résolution d'un incident critique en production",
      en: "Solving a critical production incident",
    },
    summary: {
      fr: "Analyse d'un incident bloquant jusqu'à sa cause racine, puis accompagnement de l'équipe MSP jusqu'à la résolution.",
      en: "Tracing a blocking incident down to its root cause, then guiding the MSP team through to the fix.",
    },
    challenge: {
      fr: "Un incident en production touchait une application métier, sans cause évidente et avec plusieurs équipes impliquées.",
      en: "A production incident hit a business app, with no obvious cause and several teams involved.",
    },
    approach: [
      {
        fr: "Diagnostic méthodique pour isoler la cause racine.",
        en: "Methodical diagnosis to isolate the root cause.",
      },
      {
        fr: "Accompagnement de l'équipe MSP (hébergeur) jusqu'à l'application de la correction.",
        en: "Guided the MSP team (hosting provider) until the fix was applied.",
      },
    ],
    outcome: [
      {
        fr: "Cause racine identifiée et incident résolu.",
        en: "Root cause found and incident resolved.",
      },
      {
        fr: "Correction menée de bout en bout, du diagnostic à la résolution avec l'équipe MSP.",
        en: "Fix driven end to end, from diagnosis to resolution with the MSP team.",
      },
    ],
    role: { fr: "Analyse et coordination", en: "Analysis and coordination" },
    stack: ["Java", "IBM Maximo", "WebSphere", "Production support"],
  },
  {
    slug: "banking-microservices",
    image: img("banking-microservices", 1200, 675),
    category: "fullstack",
    sector: { fr: "Banque internationale", en: "International banking" },
    year: "2022 – 2025",
    title: {
      fr: "Applications bancaires en microservices",
      en: "Microservice banking applications",
    },
    summary: {
      fr: "Développement et évolution d'applications web B2B/B2C internationales : microservices Java / Spring Boot, interfaces Angular, refactoring et rebranding.",
      en: "Building and evolving international B2B/B2C web apps: Java / Spring Boot microservices, Angular UIs, refactoring and rebranding.",
    },
    challenge: {
      fr: "Des applications internationales mêlant microservices modernes et code legacy, avec de fortes exigences de qualité et de sécurité.",
      en: "International apps mixing modern microservices with legacy code, under strict quality and security requirements.",
    },
    approach: [
      {
        fr: "Développement de microservices Java / Spring Boot / JEE et d'interfaces Angular.",
        en: "Built Java / Spring Boot / JEE microservices and Angular interfaces.",
      },
      {
        fr: "Refactoring du code legacy et revues de code systématiques.",
        en: "Refactored legacy code and ran systematic code reviews.",
      },
      {
        fr: "Contribution aux projets stratégiques de rebranding applicatif.",
        en: "Contributed to strategic application rebranding projects.",
      },
    ],
    outcome: [
      {
        fr: "Performance et maintenabilité améliorées.",
        en: "Better performance and maintainability.",
      },
      {
        fr: "Montée en compétence accélérée des nouvelles recrues grâce au mentorat.",
        en: "New hires got up to speed faster through mentoring.",
      },
    ],
    role: { fr: "Développeur Full Stack", en: "Full Stack Developer" },
    stack: ["Java", "Spring Boot", "JEE", "Microservices", "Angular", "WebSphere"],
  },
];
