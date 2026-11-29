/**
 * Real projects — sourced from the live portfolio (8 systems, real links).
 *
 * Links are derived: open-source repos share the githubRepoUrl() root from
 * profile.js, so a renamed GitHub account is fixed once. Confidential work
 * keeps links absent — the UI renders the confidentiality note and never
 * invents a link.
 *
 * @typedef {"ai"|"erp"|"fullstack"|"mobile"} ProjectCategory
 * @typedef {"open_source"|"private_client"|"private_academic"} ProjectStatus
 *
 * @typedef {Object} ProjectItem
 * @property {string}          id         stable key → translated copy in i18n projects.items.<id>
 * @property {boolean}         [featured] exactly one large case-study card
 * @property {string}          visual     abstract CSS artwork: "dashboard" | "mobile" | "terminal"
 * @property {ProjectCategory} category   filter group → projects.filters.<category>
 * @property {ProjectStatus}   status     → projects.status.<status> badge
 * @property {string}          [badge]    metric chip (site owner's published metric; English in both locales, like the live site)
 * @property {boolean}         [confidential] renders the muted "Confidential source" note instead of link buttons
 * @property {string[]}        tech       chips (proper nouns, untranslated)
 * @property {{demo?: string, repo?: string}} [links] real URLs only; missing key → button hidden
 */
import { githubRepoUrl } from "./profile.js";

/** Canonical category registry — one internal value per category. */
export const projectCategories = ["ai", "erp", "fullstack", "mobile"];

/** @type {ProjectItem[]} */
export const projects = [
  {
    id: "expenses",
    featured: true,
    visual: "dashboard",
    category: "ai",
    status: "private_academic",
    badge: "90%+ NER",
    confidential: true,
    tech: ["Python", "CAMeLBERT", "FastAPI", "Flutter"],
    /* Graduation project — private. Links intentionally absent. */
  },
  {
    id: "mohaseb",
    visual: "terminal",
    category: "erp",
    status: "open_source",
    badge: "30% Faster",
    tech: ["C#", ".NET 4.8", "SQL Server", "Entity Framework", "DevExpress"],
    links: { repo: githubRepoUrl("MOHASEB") },
  },
  {
    id: "employees",
    visual: "dashboard",
    category: "erp",
    status: "open_source",
    badge: "HR Suite",
    tech: ["PHP", "MySQL", "JavaScript", "RBAC"],
    links: { repo: githubRepoUrl("EmployeesManagement") },
  },
  {
    id: "nabd",
    visual: "mobile",
    category: "mobile",
    status: "open_source",
    badge: "Mobile App",
    tech: ["Flutter", "Dart", "Analytics UI"],
    links: { repo: githubRepoUrl("nabd") },
  },
  {
    id: "laundry",
    visual: "dashboard",
    category: "fullstack",
    status: "open_source",
    badge: "Bilingual",
    tech: ["PHP", "MySQL / PDO", "Bootstrap", "AR / EN"],
    links: { repo: githubRepoUrl("Laundry") },
  },
  {
    id: "oas",
    visual: "terminal",
    category: "ai",
    status: "private_academic",
    badge: "85%+ Accuracy",
    confidential: true,
    tech: ["Python", "Flask", "React.js", "K-Means"],
    /* Academic research system — private. Links intentionally absent. */
  },
  {
    id: "plants",
    visual: "dashboard",
    category: "fullstack",
    status: "open_source",
    /* No badge: the card already carries a real "Live demo" action link,
       and a duplicate label would violate the no-duplication rule. */
    tech: ["React.js", "Tailwind CSS", "Vercel"],
    links: {
      demo: "https://diseases-of-plants.vercel.app",
      repo: githubRepoUrl("diseases-of-plants"),
    },
  },
  {
    id: "albaha",
    visual: "dashboard",
    category: "fullstack",
    status: "private_client",
    badge: "+60% Mobile",
    confidential: true,
    tech: ["PHP", "MySQL", "AJAX", "Multilingual"],
    /* Client system — confidential. Links intentionally absent. */
  },
];
