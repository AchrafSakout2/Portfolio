import type { Localized } from "./types";

export type SkillGroup = { id: string; label: Localized; items: string[] };

export const skills: SkillGroup[] = [
  {
    id: "backend",
    label: { fr: "Architecture & Back-end", en: "Architecture & Back end" },
    items: [
      "Java",
      "Spring Boot",
      "Spring Cloud",
      "Microservices",
      "JEE",
      "REST APIs",
      "WebSphere",
    ],
  },
  {
    id: "frontend",
    label: { fr: "Front-end & UI", en: "Front end & UI" },
    items: ["Angular", "TypeScript", "JavaScript", "HTML5", "CSS3", "Web design", "UI/UX"],
  },
  {
    id: "ai",
    label: { fr: "IA & Automatisation", en: "AI & Automation" },
    items: [
      "Agentic workflows",
      "MCP (ServiceNow, Azure DevOps)",
      "Playwright",
      "Claude Code skills",
    ],
  },
  {
    id: "data",
    label: { fr: "Bases de données", en: "Databases" },
    items: ["SQL", "SQL Server (SSMS)", "DBeaver"],
  },
  {
    id: "devops",
    label: { fr: "DevOps & Outils", en: "DevOps & Tools" },
    items: ["Azure", "Azure DevOps", "Git", "ServiceNow", "Jira", "Postman"],
  },
  {
    id: "practices",
    label: { fr: "Méthodes & Pratiques", en: "Methods & Practices" },
    items: [
      "Scrum",
      "TDD",
      "Cycle en V / V-model",
      "Functional analysis",
      "Technical documentation",
      "Application security",
      "Eco-design",
    ],
  },
];
