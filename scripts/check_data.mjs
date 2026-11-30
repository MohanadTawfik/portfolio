#!/usr/bin/env node
/**
 * Data-integrity checks for the portfolio (CI-friendly, zero deps).
 *
 *   node scripts/check_data.mjs
 *
 * Verifies the invariants from docs/DATA-MODEL.md:
 *  1. EN/AR i18n key parity
 *  2. Every data id has i18n copy in both languages (and no dead entries)
 *  3. Project categories/status values are canonical enums
 *  4. Confidential projects carry no links; the GitHub deployment map only
 *     contains https URLs derived from the profile account root
 *  5. Every navSection id exists as a rendered section id
 *  6. No component hardcodes account names / contact values
 *  7. The GitHub service layer is unauthenticated (no tokens in client code)
 *
 * profile.js imports a .webp asset (Vite-only), so the three files that
 * form that import chain are copied to a temp dir with the asset import
 * stripped; everything else is imported straight from src/.
 */
import { readFileSync, readdirSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const SRC = "src";
const TMP = "/tmp/portfolio-data-check";
let failures = 0;
const fail = (msg) => {
  console.error(`  ✗ ${msg}`);
  failures++;
};
const ok = (msg) => console.log(`  ✓ ${msg}`);

/* --- stage asset-free copies of the profile import chain --- */
rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });
writeFileSync(
  join(TMP, "profile.js"),
  readFileSync(join(SRC, "data/profile.js"), "utf-8")
    .replace(/^import photo .*$/m, "")
    .replace(/^  photo,$/m, "")
);
writeFileSync(join(TMP, "projects.js"), readFileSync(join(SRC, "data/projects.js"), "utf-8"));
writeFileSync(join(TMP, "deployments.js"), readFileSync(join(SRC, "data/deployments.js"), "utf-8"));

/* --- load data + dictionaries --- */
const { profile, githubRepoUrl } = await import(`${TMP}/profile.js`);
const { projects, projectCategories } = await import(`${TMP}/projects.js`);
const { deploymentMap } = await import(`${TMP}/deployments.js`);
const { experience } = await import(`../src/data/experience.js`);
const { skills } = await import(`../src/data/skills.js`);
const { credentials } = await import(`../src/data/certifications.js`);
const { navSections } = await import(`../src/data/sections.js`);
const en = (await import(`../src/i18n/en.js`)).default;
const ar = (await import(`../src/i18n/ar.js`)).default;

/* --- helpers --- */
const flat = (o, p = "") =>
  Object.entries(o).flatMap(([k, v]) =>
    typeof v === "object" && v !== null && !Array.isArray(v) ? flat(v, `${p}${k}.`) : [`${p}${k}`]
  );

console.log("\n1) i18n key parity");
{
  const ek = new Set(flat(en)), ak = new Set(flat(ar));
  const onlyEn = [...ek].filter((k) => !ak.has(k));
  const onlyAr = [...ak].filter((k) => !ek.has(k));
  if (onlyEn.length || onlyAr.length) {
    onlyEn.forEach((k) => fail(`only in EN: ${k}`));
    onlyAr.forEach((k) => fail(`only in AR: ${k}`));
  } else ok(`mirrored 1:1 (${ek.size} keys)`);
}

console.log("\n2) data ids ⇄ i18n copy");
{
  const collections = [
    ["projects.items", projects.map((p) => p.id)],
    ["experience.items", experience.map((e) => e.id)],
    ["expertise.cats", skills.map((s) => s.id)],
    ["credentials.items", [...credentials.education, ...credentials.certifications].map((c) => c.id)],
  ];
  for (const [prefix, ids] of collections) {
    for (const [dict, name] of [[en, "EN"], [ar, "AR"]]) {
      const node = prefix.split(".").reduce((o, k) => o?.[k], dict);
      if (!node) { fail(`${prefix} missing in ${name}`); continue; }
      ids.forEach((id) => id in node || fail(`${prefix}.${id} missing in ${name}`));
      Object.keys(node).forEach((id) => ids.includes(id) || fail(`${prefix}.${id} in ${name} has no data entry (dead copy)`));
    }
  }
  ok("all collections have matching copy in both languages");
}

console.log("\n3) canonical enums");
{
  const STATUSES = ["open_source", "private_client", "private_academic"];
  projects.forEach((p) => {
    projectCategories.includes(p.category) || fail(`project ${p.id}: unknown category "${p.category}"`);
    STATUSES.includes(p.status) || fail(`project ${p.id}: unknown status "${p.status}"`);
    en.projects.filters[p.category] || fail(`projects.filters.${p.category} missing in EN`);
    en.projects.status[p.status] || fail(`projects.status.${p.status} missing in EN`);
    ar.projects.status[p.status] || fail(`projects.status.${p.status} missing in AR`);
  });
  ok("categories/status values canonical + localized");
}

console.log("\n4) link policy (no fabrication)");
{
  projects.forEach((p) => {
    if (p.confidential && p.links && (p.links.repo || p.links.demo))
      fail(`confidential project ${p.id} carries links`);
    if (p.links?.repo && !p.links.repo.startsWith("https://github.com/"))
      fail(`project ${p.id}: repo URL is not a GitHub URL`);
  });
  /* Deployment map: https-only URLs whose keys point at the account root. */
  Object.entries(deploymentMap).forEach(([full, url]) => {
    if (!url.startsWith("https://")) fail(`deployment ${full}: non-https URL ${url}`);
    if (!full.startsWith(`${profile.githubUser}/`))
      fail(`deployment ${full}: key not under the ${profile.githubUser} account`);
  });
  ok("confidential work link-free; deployment map https-only, account-derived");
}

console.log("\n5) nav registry ⇄ rendered sections");
{
  /* Section ids live in the section components (Section id="…"), so scan
     every component file, not just App.jsx. */
  const ids = new Set();
  const dirs = readdirSync(join(SRC, "components"), { withFileTypes: true });
  for (const d of dirs) {
    for (const f of readdirSync(join(SRC, "components", d.name))) {
      const content = readFileSync(join(SRC, "components", d.name, f), "utf-8");
      for (const m of content.matchAll(/\bid=["']([a-z-]+)["']/g)) ids.add(m[1]);
    }
  }
  /* Hero's section id is set directly on the <section> element. */
  const hero = readFileSync(join(SRC, "components/hero/Hero.jsx"), "utf-8");
  for (const m of hero.matchAll(/\bid=["']([a-z-]+)["']/g)) ids.add(m[1]);
  navSections.forEach(({ id }) => {
    ids.has(id) || fail(`navSection "${id}" has no rendered section`);
  });
  ok(`${navSections.length} navSections resolve to real DOM ids`);
}

console.log("\n6) no hardcoded identity in components");
{
  const banned = [profile.email, profile.whatsapp, `github.com/${profile.githubUser}/`];
  const dirs = readdirSync(join(SRC, "components"), { withFileTypes: true });
  for (const d of dirs) {
    const files = readdirSync(join(SRC, "components", d.name));
    for (const f of files) {
      const content = readFileSync(join(SRC, "components", d.name, f), "utf-8");
      banned.forEach((needle) => {
        if (content.includes(needle))
          fail(`${d.name}/${f} hardcodes "${needle}" — import it from src/data/profile.js`);
      });
    }
  }
  ok("components free of hardcoded identity values");
}

console.log("\n7) GitHub service is unauthenticated");
{
  const service = readFileSync(join(SRC, "services/github.js"), "utf-8");
  /Authorization/i.test(service) && fail("services/github.js sends an Authorization header");
  /ghp_|github_pat_/i.test(service) && fail("services/github.js contains a token literal");
  service.includes("api.github.com") || fail("services/github.js does not target the public API");
  readdirSync(join(SRC, "components/github")).forEach((f) => {
    const content = readFileSync(join(SRC, "components/github", f), "utf-8");
    /api\.github\.com|Authorization|fetch\(/.test(content) &&
      f !== "Github.jsx" &&
      fail(`components/github/${f} calls the API directly — use services/github.js`);
  });
  ok("no tokens; API access confined to the service layer");
}

rmSync(TMP, { recursive: true, force: true });
console.log(failures ? `\n${failures} FAILURE(S)\n` : "\nALL CHECKS PASSED\n");
process.exit(failures ? 1 : 0);
