/**
 * Canonical navigation registry — the single source for section order.
 *
 * Navbar, Footer and the command palette all derive their lists from this
 * file; no component keeps its own copy of the ids. Home is not a nav link:
 * the logo serves as the Home anchor (aria-labelled).
 *
 * @typedef {Object} NavSection
 * @property {string} id  section anchor id (must match an element on the page)
 * @property {string} key i18n label key → nav.<key>
 */

/** @type {NavSection[]} */
export const navSections = [
  { id: "about", key: "nav.about" },
  { id: "expertise", key: "nav.expertise" },
  { id: "projects", key: "nav.projects" },
  { id: "github", key: "nav.github" },
  { id: "experience", key: "nav.experience" },
  { id: "credentials", key: "nav.credentials" },
  { id: "contact", key: "nav.contact" },
];
