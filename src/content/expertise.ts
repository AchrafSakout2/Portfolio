import type { Localized } from "./types";

export type ExpertiseArea = {
  id: "backend" | "frontend" | "ai";
  title: Localized;
  subtitle: string;
  description: Localized;
  tags: string[];
};

export const expertise: ExpertiseArea[] = [
  {
    id: "backend",
    title: { fr: "Back-end", en: "Back end" },
    subtitle: "Java · Spring Boot · Microservices",
    description: {
      fr: "Architectures microservices et API REST performantes en Java / Spring Boot, intégration d'ERP (IBM Maximo) et refactoring de code legacy.",
      en: "Microservice architectures and fast REST APIs with Java / Spring Boot, ERP integration (IBM Maximo) and legacy code refactoring.",
    },
    tags: ["Java", "Spring Boot", "Spring Cloud", "JEE", "REST", "SQL"],
  },
  {
    id: "frontend",
    title: { fr: "Front-end", en: "Front end" },
    subtitle: "Angular · TypeScript · UI/UX",
    description: {
      fr: "Interfaces Angular modernes et maintenables, attentives à l'ergonomie et à l'expérience utilisateur, y compris la migration d'interfaces legacy.",
      en: "Modern, maintainable Angular interfaces with a focus on usability and user experience, including the migration of legacy UIs.",
    },
    tags: ["Angular", "TypeScript", "JavaScript", "HTML5", "CSS3", "UI/UX"],
  },
  {
    id: "ai",
    title: { fr: "IA & Automatisation", en: "AI & Automation" },
    subtitle: "Agentic workflows · MCP · Claude Code",
    description: {
      fr: "Workflows agentiques connectés aux outils de l'équipe (ServiceNow, Playwright, Azure DevOps) via MCP pour automatiser le build, le triage et la qualification des bugs.",
      en: "Agentic workflows connected to the team's tools (ServiceNow, Playwright, Azure DevOps) through MCP to automate builds, triage and bug qualification.",
    },
    tags: ["MCP", "Claude Code", "Playwright", "ServiceNow", "Azure DevOps"],
  },
];
