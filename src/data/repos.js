/**
 * Fallback GitHub repositories — the six public repos shown on the live site,
 * with their real update dates. The GitHub section renders these immediately
 * and enriches them with live public stats (repos/followers) when the public
 * GitHub API responds; private and confidential work stays excluded.
 *
 * href is derived from the githubRepoUrl() root in profile.js — no component
 * ever hardcodes an account name. Copy (descriptions + localized dates) lives
 * in i18n → github.items.<id>.
 *
 * @typedef {Object} RepoItem
 * @property {string} id        i18n copy key → github.items.<id>
 * @property {string} name      repository slug (GitHub truth)
 * @property {string} language  primary language label (GitHub truth)
 * @property {string} href      derived repository URL
 * @property {boolean} live     has a live deployment
 */
import { githubRepoUrl } from "./profile.js";

/** @type {RepoItem[]} */
export const githubRepos = [
  { id: "mohaseb", name: "MOHASEB", language: "C#", href: githubRepoUrl("MOHASEB"), live: false },
  { id: "employees", name: "EmployeesManagement", language: "PHP", href: githubRepoUrl("EmployeesManagement"), live: false },
  { id: "laundry", name: "Laundry", language: "PHP", href: githubRepoUrl("Laundry"), live: false },
  { id: "nabd", name: "nabd", language: "Dart", href: githubRepoUrl("nabd"), live: false },
  { id: "plants", name: "diseases-of-plants", language: "CSS", href: githubRepoUrl("diseases-of-plants"), live: true },
  { id: "ecommerce", name: "Smart-eCommerce", language: "PHP", href: githubRepoUrl("Smart-eCommerce"), live: false },
];
