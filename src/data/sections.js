/**
 * Canonical navigation registry — the single source for section order.
 *
 * Navbar, Footer and the command palette all derive their lists from this
 * file; no component keeps its own copy of the ids. The Credentials section
 * is intentionally absent: it is reached by scrolling, not navigation.
 *
 * @typedef {Object} NavSection
 * @property {string} id  section anchor id (must match an element on the page)
 * @property {string} key i18n label key → nav.<key>
 */

/** @type {NavSection[]} */
export const navSections = [
  { id: "home", key: "nav.home" },
  { id: "about", key: "nav.about" },
  { id: "expertise", key: "nav.expertise" },
  { id: "projects", key: "nav.projects" },
  { id: "github", key: "nav.github" },
  { id: "experience", key: "nav.experience" },
  { id: "contact", key: "nav.contact" },
];
