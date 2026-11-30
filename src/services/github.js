/**
 * GitHub service layer (Phase 6) — the ONLY module that talks to the GitHub
 * REST API. UI components never fetch directly.
 *
 * Policy:
 *  - Unauthenticated public API only. No tokens, ever (brief §16): a PAT must
 *    never live in client code. The unauthenticated limit (60 req/h per IP)
 *    is respected with a session cache + stale-while-revalidate below.
 *  - Stale-while-revalidate: a cached snapshot renders instantly on mount and
 *    a background refresh replaces it when it lands. The page stays usable
 *    when the API is rate-limited or unreachable (brief §10).
 *  - Only public, original repositories are ever returned: `private` and
 *    `fork` entries are filtered out before they leave this module.
 *  - No numbers are invented: callers receive `null` for anything the API
 *    did not provide and render an explicit unavailable state instead.
 */

import { profile } from "../data/profile.js";
import { deploymentMap } from "../data/deployments.js";

const CACHE_KEY = "gh-integration-v1";
const CACHE_TTL_MS = 30 * 60 * 1000; /* 30 min — same policy as Phase 4 stats */
const FETCH_TIMEOUT_MS = 8000;

const API_ROOT = "https://api.github.com";

/** Fields kept per repository — lean cache, nothing sensitive (all public). */
function slimRepo(r) {
  return {
    name: r.name,
    fullName: r.full_name,
    htmlUrl: r.html_url,
    description: r.description ?? null,
    language: r.language ?? null,
    stars: r.stargazers_count ?? 0,
    forks: r.forks_count ?? 0,
    updatedAt: r.updated_at ?? null,
    homepage: r.homepage ?? null,
  };
}

function readCache() {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.repos)) return parsed; /* any age */
  } catch {
    /* storage unavailable / corrupt entry — treated as no cache */
  }
  return null;
}

function writeCache(data) {
  try {
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ...data, at: Date.now() }));
  } catch {
    /* storage unavailable — non-critical */
  }
}

/** fetch with a hard timeout so a hanging API never blocks the UI. */
async function getJSON(url) {
  const ctrl = new AbortController();
  const timeout = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Load profile + repositories. Resolves with
 * `{ user, repos, fromCache, errors }` where `user`/`repos` may be `null`
 * and `errors` lists which endpoint(s) failed. Never rejects.
 *
 * Stale-while-revalidate: a snapshot younger than the TTL is served without
 * touching the network; otherwise a refresh is attempted and — if it fails —
 * the last good (stale) snapshot is still returned so the UI degrades to a
 * notice instead of an error. Only when no snapshot exists at all do the
 * callers receive `null` (→ error state).
 *
 * @param {{ force?: boolean }} [options]  `force` skips the fresh-cache short circuit
 * @returns {Promise<{user: object|null, repos: Array<object>|null, fromCache: boolean, errors: string[]}>}
 */
export async function loadGitHubData(options = {}) {
  const cached = readCache();
  const cacheFresh = cached !== null && Date.now() - cached.at < CACHE_TTL_MS;

  if (cacheFresh && !options.force) {
    return { user: cached.user, repos: cached.repos, fromCache: true, errors: [] };
  }

  const errors = [];
  const [user, repos] = await Promise.allSettled([
    getJSON(`${API_ROOT}/users/${profile.githubUser}`),
    getJSON(`${API_ROOT}/users/${profile.githubUser}/repos?per_page=100&sort=updated`),
  ]);

  let userData = null;
  if (user.status === "fulfilled") {
    userData = {
      login: user.value.login,
      publicRepos: user.value.public_repos,
      followers: user.value.followers,
      following: user.value.following,
      profileUrl: user.value.html_url,
    };
  } else {
    errors.push("user");
  }

  let repoList = null;
  if (repos.status === "fulfilled") {
    repoList = (Array.isArray(repos.value) ? repos.value : [])
      .filter((r) => !r.private && !r.fork) /* public originals only */
      .map(slimRepo);
  } else {
    errors.push("repos");
  }

  if (userData !== null && repoList !== null) {
    writeCache({ user: userData, repos: repoList });
    return { user: userData, repos: repoList, fromCache: false, errors };
  }

  /* Partial or total failure — fall back to the last good snapshot. */
  if (cached) {
    return { user: cached.user, repos: cached.repos, fromCache: true, errors };
  }
  return { user: userData, repos: repoList, fromCache: false, errors };
}

/** Sum stars/forks across the repositories actually displayed. */
export function repoTotals(repos) {
  return (repos || []).reduce(
    (acc, r) => ({ stars: acc.stars + r.stars, forks: acc.forks + r.forks }),
    { stars: 0, forks: 0 }
  );
}

/** Languages present in the repo set, most-used first (for the filter chips). */
export function repoLanguages(repos) {
  const counts = new Map();
  for (const r of repos || []) {
    if (r.language) counts.set(r.language, (counts.get(r.language) || 0) + 1);
  }
  return [...counts.entries()]
    .map(([language, count]) => ({ language, count }))
    .sort((a, b) => b.count - a.count || a.language.localeCompare(b.language));
}

/**
 * Verified live deployment URL for a repository, or `null`.
 * Order: the repo's own homepage field (owner-set on GitHub = verified),
 * then the centralized mapping in data/deployments.js. Nothing is guessed.
 */
export function resolveDemoUrl(repo) {
  if (!repo) return null;
  const home = (repo.homepage || "").trim();
  if (/^https?:\/\//i.test(home)) return home;
  return deploymentMap[repo.fullName] || null;
}

/**
 * Locale-aware relative "updated" label, e.g. "3 days ago" / "قبل ٣ أيام".
 * Falls back to the ISO date when Intl has no usable form.
 */
export function formatRelativeDate(iso, locale = "en") {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const diffMs = date.getTime() - Date.now();
  const minutes = Math.round(diffMs / 60000);
  try {
    const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
    if (Math.abs(minutes) < 60) return rtf.format(minutes, "minute");
    const hours = Math.round(minutes / 60);
    if (Math.abs(hours) < 24) return rtf.format(hours, "hour");
    const days = Math.round(hours / 24);
    if (Math.abs(days) < 31) return rtf.format(days, "day");
    const months = Math.round(days / 30);
    if (Math.abs(months) < 12) return rtf.format(months, "month");
    return rtf.format(Math.round(days / 365), "year");
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

/** Locale-aware number formatting (1,234 / ١٬٢٣٤). */
export function formatCount(n, locale = "en") {
  try {
    return new Intl.NumberFormat(locale).format(n);
  } catch {
    return String(n);
  }
}

/** Test seam: clear the session cache (used by QA tooling only). */
export function clearGitHubCache() {
  try {
    window.sessionStorage.removeItem(CACHE_KEY);
  } catch {
    /* non-critical */
  }
}
