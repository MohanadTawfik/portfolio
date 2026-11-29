/**
 * Real technical stack — sourced from the live portfolio's Skills section.
 * Tech names are proper nouns and stay untranslated in both languages.
 * Icons are Lucide names rendered in src/components/expertise/Expertise.jsx.
 *
 * @typedef {Object} SkillCategory
 * @property {string}   id    i18n copy key → expertise.cats.<id> (title, desc)
 * @property {string}   icon  Lucide icon name, resolved in Expertise.jsx
 * @property {string}   span  Tailwind grid span class (columns of 6)
 * @property {string[]} items technology names — exactly what the live site lists
 */

/** @type {SkillCategory[]} */
export const skills = [
  {
    id: "frontend",
    icon: "MonitorSmartphone",
    span: "md:col-span-3",
    items: [
      "React.js",
      "JavaScript",
      "Flutter (Dart)",
      "Responsive Design",
      "UI/UX & WCAG Accessibility",
      "DevExpress UI",
    ],
  },
  {
    id: "backend",
    icon: "Server",
    span: "md:col-span-3",
    items: [
      "Python",
      "FastAPI",
      "Flask",
      "Node.js",
      "PHP / Laravel",
      "C# / ASP.NET Core",
      "Java",
      "REST API Design",
      "MVC Architecture",
    ],
  },
  {
    id: "ai",
    icon: "Sparkles",
    span: "md:col-span-2",
    items: [
      "AI Agents & Tool Calling",
      "n8n Automation Pipelines",
      "Webhooks & Prompt Engineering",
      "Arabic NLP & CAMeLBERT",
      "NER & Text Classification",
      "Sentiment Analysis",
      "XGBoost & K-Means",
      "Deep Learning",
    ],
  },
  {
    id: "databases",
    icon: "Database",
    span: "md:col-span-2",
    items: [
      "SQL",
      "MySQL",
      "SQL Server",
      "Oracle",
      "MongoDB",
      "SQLite",
      "Entity Framework",
      "Query Optimization",
    ],
  },
  {
    id: "devops",
    icon: "Wrench",
    span: "md:col-span-2",
    items: [
      "Docker",
      "Git & GitHub",
      "CLI / Terminal",
      "Postman",
      "VS Code & Visual Studio",
      "Report Builder",
      "Agile / Scrum",
      "UML Modeling",
      "Clean Code",
    ],
  },
];

/**
 * Hero technology indicators — the small, scannable proof band under the
 * value proposition. Every name is a verbatim member of the categories
 * above; the hero must never advertise a technology the Skills section
 * does not list.
 */
export const coreStack = [
  "React",
  "Node.js",
  "Python",
  "FastAPI",
  "Laravel",
  "Flutter",
  "MySQL",
  "Docker",
];
