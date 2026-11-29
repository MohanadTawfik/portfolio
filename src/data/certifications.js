/**
 * Real education & certifications — sourced from the live portfolio.
 * `verify` is a public credential URL; it stays "" where none exists and the
 * verification button is hidden.
 *
 * `kind` is metadata for later phases (grouping/filtering) — it changes
 * nothing on screen. It is classified conservatively from what the live site
 * itself claims: one degree, one competition award, five training
 * certifications. Nothing was upgraded or reclassified.
 *
 * @typedef {"degree"|"award"|"certification"} CredentialKind
 *
 * @typedef {Object} CredentialItem
 * @property {string} id         i18n copy key → credentials.items.<id>
 * @property {CredentialKind} kind conservative classification of the credential
 * @property {string} verify     public verification URL ("" = none → button hidden)
 */

/** @type {CredentialItem[]} */
const education = [{ id: "edu1", kind: "degree", verify: "" }];

/** @type {CredentialItem[]} */
const certifications = [
  { id: "award1", kind: "award", verify: "" },
  { id: "c1", kind: "certification", verify: "" },
  { id: "c2", kind: "certification", verify: "" },
  { id: "c3", kind: "certification", verify: "" },
  { id: "c4", kind: "certification", verify: "" },
  { id: "c5", kind: "certification", verify: "" },
];

export const credentials = { education, certifications };
