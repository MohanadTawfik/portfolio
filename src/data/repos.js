/**
 * Fallback GitHub repositories — the six public repos shown on the live site,
 * with their real update dates. The GitHub section renders these immediately
 * and enriches them with live public stats (repos/followers) when the public
 * GitHub API responds; private and confidential work stays excluded.
 *
 * Copy (descriptions + localized dates) lives in i18n → github.items.<id>.
 */
export const githubRepos = [
  { id: "mohaseb", name: "MOHASEB", language: "C#", href: "https://github.com/MohanadTawfik/MOHASEB", live: false },
  { id: "employees", name: "EmployeesManagement", language: "PHP", href: "https://github.com/MohanadTawfik/EmployeesManagement", live: false },
  { id: "laundry", name: "Laundry", language: "PHP", href: "https://github.com/MohanadTawfik/Laundry", live: false },
  { id: "nabd", name: "nabd", language: "Dart", href: "https://github.com/MohanadTawfik/nabd", live: false },
  { id: "plants", name: "diseases-of-plants", language: "CSS", href: "https://github.com/MohanadTawfik/diseases-of-plants", live: true },
  { id: "ecommerce", name: "Smart-eCommerce", language: "PHP", href: "https://github.com/MohanadTawfik/Smart-eCommerce", live: false },
];
