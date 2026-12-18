import type { Localized } from "./types";

export type ProjectCategory = "fullstack" | "ai" | "delivery";

export const projectCategories: { id: ProjectCategory; label: Localized }[] = [
  { id: "fullstack", label: { fr: "Full Stack", en: "Full Stack" } },
  { id: "ai", label: { fr: "IA & Automatisation", en: "AI & Automation" } },
  { id: "delivery", label: { fr: "Production & Delivery", en: "Production & Delivery" } },
];

export type Project = {
  slug: string;
  category: ProjectCategory;
  featured?: boolean;
  /** Client named by sector only, unless approved otherwise. */
  sector: Localized;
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
  /** Optional visual in /public. No screenshots of internal client apps. */
  image?: string;
};

/** Case studies, in display order. */
export const projects: Project[] = [
  {
    slug: "asset-management-ux-overhaul",
    category: "fullstack",
    featured: true,
    sector: { fr: "Eau & déchets", en: "Water & waste" },
    year: "2026",
    title: {
      fr: "Refonte UX d'une application de gestion d'actifs",
      en: "UX overhaul of an asset-management app",
    },
    summary: {
      fr: "Faire évoluer une application métier connectée à IBM Maximo : plus rapide, plus ergonomique, et une expérience utilisateur nettement améliorée entre deux itérations.",
      en: "Evolving a business app connected to IBM Maximo: faster, easier to use, with a clearly better user experience between two iterations.",
    },
    challenge: {
      fr: "Une application utilisée au quotidien par les équipes terrain, jugée lente et peu intuitive, devait évoluer sans interrompre l'activité.",
      en: "An app used daily by field teams was seen as slow and unintuitive, and had to evolve without disrupting operations.",
    },
    approach: [
      {
        fr: "Propositions d'amélioration et prises d'initiative au-delà du backlog.",
        en: "Proposed improvements and took initiative beyond the backlog.",
      },
      {
        fr: "Optimisation des échanges front / back et des API REST vers Maximo.",
        en: "Optimised front/back exchanges and the REST APIs to Maximo.",
      },
      {
        fr: "Travail sur l'ergonomie des écrans et le dynamisme de l'interface Angular.",
        en: "Reworked screen usability and the responsiveness of the Angular UI.",
      },
    ],
    outcome: [
      {
        fr: "Le client a salué des améliorations nettes en dynamisme, ergonomie et expérience utilisateur.",
        en: "The client praised clear gains in responsiveness, usability and user experience.",
      },
      {
        fr: "Une évolution significative entre les deux itérations de la version.",
        en: "A significant step up between the two iterations of the release.",
      },
    ],
    role: { fr: "Développeur Full Stack (équipe de 3)", en: "Full Stack Developer (team of 3)" },
    stack: ["Angular", "TypeScript", "Java", "Spring Boot", "IBM Maximo", "REST"],
  },
  {
    slug: "ai-build-skill",
    category: "ai",
    featured: true,
    sector: { fr: "Eau & déchets", en: "Water & waste" },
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
    slug: "ai-bug-triage",
    category: "ai",
    sector: { fr: "Eau & déchets", en: "Water & waste" },
    year: "2026",
    title: {
      fr: "Triage automatisé des incidents avec MCP",
      en: "Automated incident triage with MCP",
    },
    summary: {
      fr: "Une automatisation connectée à ServiceNow et Playwright via MCP qui trie, reproduit et qualifie les incidents avant de créer le bug dans Azure DevOps.",
      en: "An automation connected to ServiceNow and Playwright through MCP that sorts, reproduces and qualifies incidents before filing the bug in Azure DevOps.",
    },
    challenge: {
      fr: "Les tickets faisaient des allers-retours entre équipes avant d'être qualifiés : demandes et anomalies mélangées, reproductions incomplètes.",
      en: "Tickets bounced between teams before being qualified: requests mixed with defects, incomplete reproductions.",
    },
    approach: [
      {
        fr: "Lecture des tickets via le serveur MCP ServiceNow et tri demandes / anomalies.",
        en: "Reads tickets through the ServiceNow MCP server and separates requests from defects.",
      },
      {
        fr: "Tentative de reproduction en recette avec Playwright et des identifiants dédiés à l'IA.",
        en: "Tries to reproduce in staging with Playwright and dedicated AI credentials.",
      },
      {
        fr: "Création du bug qualifié dans Azure DevOps (étapes + capture d'écran) et mise à jour de la référence dans ServiceNow.",
        en: "Files a qualified bug in Azure DevOps (steps + screenshot) and links it back in ServiceNow.",
      },
    ],
    outcome: [
      {
        fr: "Fin des allers-retours entre équipes sur la qualification.",
        en: "No more back-and-forth between teams to qualify issues.",
      },
      {
        fr: "Des bugs arrivent dans le backlog déjà reproduits et documentés.",
        en: "Bugs reach the backlog already reproduced and documented.",
      },
    ],
    role: { fr: "Conception et réalisation", en: "Design and implementation" },
    stack: ["MCP", "ServiceNow", "Playwright", "Azure DevOps", "Claude Code"],
  },
  {
    slug: "zero-incident-major-release",
    category: "delivery",
    sector: { fr: "Eau & déchets", en: "Water & waste" },
    year: "2026",
    title: {
      fr: "Mise en production majeure sans incident",
      en: "Zero-incident major release",
    },
    summary: {
      fr: "Livraison d'une nouvelle version majeure d'une application de maintenance (GMAO) en production, dans le créneau prévu et sans aucune anomalie.",
      en: "Shipping a new major version of a maintenance-management app to production, within the planned window and with zero defects.",
    },
    metric: { value: "0", label: { fr: "anomalie en production", en: "production defects" } },
    challenge: {
      fr: "Une version majeure à déployer sur un créneau de deux heures, sur une application critique pour les équipes de maintenance.",
      en: "A major version to deploy within a two-hour window, on an app the maintenance teams rely on.",
    },
    approach: [
      {
        fr: "Préparation de la version et assistance technique pendant la mise en production.",
        en: "Prepared the release and provided technical support during go-live.",
      },
      {
        fr: "Coordination avec l'hébergeur et tests de surface après déploiement.",
        en: "Coordinated with the hosting provider and ran smoke tests after deployment.",
      },
    ],
    outcome: [
      {
        fr: "Mise en production réussie dans le créneau, aucune anomalie signalée.",
        en: "Released on schedule, with no defects reported.",
      },
      {
        fr: "Tests de surface concluants dès la fin du déploiement.",
        en: "Smoke tests passed right after deployment.",
      },
    ],
    role: {
      fr: "Développeur Full Stack, support MEP",
      en: "Full Stack Developer, release support",
    },
    stack: ["Java", "Spring Boot", "Angular", "IBM Maximo"],
  },
  {
    slug: "production-incident-root-cause",
    category: "delivery",
    sector: { fr: "Eau & déchets", en: "Water & waste" },
    year: "2026",
    title: {
      fr: "Résolution d'un incident critique en production",
      en: "Solving a critical production incident",
    },
    summary: {
      fr: "Analyse d'un incident bloquant jusqu'à sa cause racine, puis accompagnement de l'hébergeur jusqu'à la résolution.",
      en: "Tracing a blocking incident down to its root cause, then guiding the hosting provider through to the fix.",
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
        fr: "Accompagnement de l'hébergeur (MSP) pour appliquer la correction.",
        en: "Worked with the hosting provider (MSP) to apply the fix.",
      },
    ],
    outcome: [
      {
        fr: "Cause racine identifiée et incident résolu.",
        en: "Root cause found and incident resolved.",
      },
      {
        fr: "Correction menée de bout en bout, du diagnostic à la résolution chez l'hébergeur.",
        en: "Fix driven end to end, from diagnosis to resolution with the hosting provider.",
      },
    ],
    role: { fr: "Analyse et coordination", en: "Analysis and coordination" },
    stack: ["Java", "IBM Maximo", "Production support"],
  },
  {
    slug: "banking-microservices",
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
