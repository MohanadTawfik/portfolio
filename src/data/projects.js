/**
 * Real projects — sourced from the live portfolio (8 systems, real links).
 *
 * Fields:
 * - id:         selects translated copy → i18n projects.items.<id>
 * - featured:   the large case-study card
 * - visual:     abstract CSS artwork variant: "dashboard" | "mobile" | "terminal"
 * - category:   filter group → projects.filters.<category> (counts render live)
 * - status:     "open_source" | "private_client" | "private_academic"
 *               → projects.status.<status> badge
 * - badge:      the metric chip on the card (kept in English in both locales,
 *               matching the live site)
 * - confidential: renders the muted "Confidential source" note instead of
 *               link buttons. NEVER link private repositories.
 * - tech:       chips (proper nouns, untranslated)
 * - links:      real URLs only, from the live site's GitHub section.
 */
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
    links: { demo: "", repo: "" },
  },
  {
    id: "mohaseb",
    visual: "terminal",
    category: "erp",
    status: "open_source",
    badge: "30% Faster",
    tech: ["C#", ".NET 4.8", "SQL Server", "Entity Framework", "DevExpress"],
    links: { demo: "", repo: "https://github.com/MohanadTawfik/MOHASEB" },
  },
  {
    id: "employees",
    visual: "dashboard",
    category: "erp",
    status: "open_source",
    badge: "HR Suite",
    tech: ["PHP", "MySQL", "JavaScript", "RBAC"],
    links: { demo: "", repo: "https://github.com/MohanadTawfik/EmployeesManagement" },
  },
  {
    id: "nabd",
    visual: "mobile",
    category: "mobile",
    status: "open_source",
    badge: "Mobile App",
    tech: ["Flutter", "Dart", "Analytics UI"],
    links: { demo: "", repo: "https://github.com/MohanadTawfik/nabd" },
  },
  {
    id: "laundry",
    visual: "dashboard",
    category: "fullstack",
    status: "open_source",
    badge: "Bilingual",
    tech: ["PHP", "MySQL / PDO", "Bootstrap", "AR / EN"],
    links: { demo: "", repo: "https://github.com/MohanadTawfik/Laundry" },
  },
  {
    id: "oas",
    visual: "terminal",
    category: "ai",
    status: "private_academic",
    badge: "85%+ Accuracy",
    confidential: true,
    tech: ["Python", "Flask", "React.js", "K-Means"],
    links: { demo: "", repo: "" },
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
      repo: "https://github.com/MohanadTawfik/diseases-of-plants",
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
    links: { demo: "", repo: "" },
  },
];
