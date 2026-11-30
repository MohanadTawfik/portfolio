/**
 * Verified live-deployment mapping (brief §8) — the single, easy-to-maintain
 * place where repository → live URL knowledge lives. Add one line per
 * deployment; delete a line when a deployment dies. Nothing here is guessed:
 * every URL below was verified reachable and matches a real repository on
 * the account. Repositories not listed simply render without a demo link.
 *
 * Runtime note: a repository whose GitHub `homepage` field holds an https URL
 * is also trusted (the owner set it on GitHub itself) — see
 * services/github.js resolveDemoUrl(). This map is the override/addition for
 * repos that keep their homepage empty.
 */
import { githubRepoUrl } from "./profile.js";

const repo = (name) => githubRepoUrl(name).replace("https://github.com/", "");

/** @type {Record<string, string>} fullName → live deployment URL */
export const deploymentMap = {
  [`${repo("portfolio")}`]: "https://mohanadtawfik.vercel.app",
  [`${repo("Mohanad-portfolio")}`]: "https://mohanadtawfik.lovable.app",
  [`${repo("diseases-of-plants")}`]: "https://diseases-of-plants.vercel.app",
};
