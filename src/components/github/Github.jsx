import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, CircleAlert } from "lucide-react";
import { Github as GithubIcon } from "../ui/BrandIcons.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import Button from "../ui/Button.jsx";
import SectionHeader from "../ui/SectionHeader.jsx";
import { Section } from "../layout/Section.jsx";
import { profile } from "../../data/profile.js";
import { githubRepos } from "../../data/repos.js";
import { useStagger, useStaggerItem, useFadeUp, VIEWPORT } from "../../lib/motion.js";

/** GitHub language identity colors (github.com palette) for the dot markers. */
const LANG_COLORS = {
  "C#": "#178600",
  PHP: "#4F5D95",
  Dart: "#00B4AB",
  CSS: "#563d7c",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
};

/**
 * GitHub (Phase 27): public activity only — live public stats from the GitHub
 * REST API when available, the contribution graph image, and the six public
 * repositories from the live site. Confidential client work stays excluded.
 *
 * Phase 4 hardening: successful stats are cached in sessionStorage for 30
 * minutes so repeat visits / route returns do not burn API quota, and the
 * request times out after 8s so a hanging API never leaves the card in its
 * loading state. Failures fall back to the cached/live-data-only UI — no
 * numbers are ever invented.
 */
const STATS_CACHE_KEY = "gh-stats-v1";
const STATS_TTL_MS = 30 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8000;

function readStatsCache() {
  try {
    const raw = window.sessionStorage.getItem(STATS_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.repos === "number" &&
      typeof parsed.followers === "number" &&
      Date.now() - parsed.at < STATS_TTL_MS
    ) {
      return parsed;
    }
  } catch {
    /* storage unavailable / corrupt entry — treated as no cache */
  }
  return null;
}

function writeStatsCache(stats) {
  try {
    window.sessionStorage.setItem(
      STATS_CACHE_KEY,
      JSON.stringify({ ...stats, at: Date.now() })
    );
  } catch {
    /* storage unavailable — non-critical */
  }
}

export default function Github() {
  const { t } = useTranslation();
  const parent = useStagger(0.1, 0.05);
  const item = useStaggerItem();
  const fade = useFadeUp();

  const cached = useRef(readStatsCache());
  const [stats, setStats] = useState(() =>
    cached.current ? { repos: cached.current.repos, followers: cached.current.followers } : null
  );
  const [failed, setFailed] = useState(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    const ctrl = new AbortController();
    const timeout = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
    /* Live public stats only; the account name comes from the centralized
       profile — no component hardcodes it. */
    fetch(`https://api.github.com/users/${profile.githubUser}`, {
      signal: ctrl.signal,
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d) => {
        if (mounted.current) {
          const next = { repos: d.public_repos, followers: d.followers };
          setStats(next);
          writeStatsCache(next);
        }
      })
      .catch(() => {
        if (mounted.current) setFailed(true);
      });
    return () => {
      mounted.current = false;
      clearTimeout(timeout);
      ctrl.abort();
    };
  }, []);

  return (
    <Section id="github" labelledBy="github-title" pad="py-20 md:py-28">
      <SectionHeader
        id="github-title"
        eyebrow={t("github.label")}
        title={t("github.title")}
        subtitle={t("github.subtitle")}
      />

      <motion.div
        variants={parent}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="mt-14 space-y-6"
      >
        {/* Live public stats + profile CTA */}
        <motion.div variants={item}>
          <GlassCard variant="flat" className="flex flex-col gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-8">
                <div>
                  <p className="font-display text-3xl font-semibold text-accent-light">
                    {stats ? stats.repos : "—"}
                  </p>
                  <p className="mt-1 text-xs text-ink-3">{t("github.stats.repos")}</p>
                </div>
                <div className="h-10 w-px bg-white/10" aria-hidden="true" />
                <div>
                  <p className="font-display text-3xl font-semibold text-accent-light">
                    {stats ? stats.followers : "—"}
                  </p>
                  <p className="mt-1 text-xs text-ink-3">{t("github.stats.followers")}</p>
                </div>
              </div>
              {/* API unreachable: same live-data-only policy, made explicit */}
              {failed ? (
                <p className="mt-3 max-w-md text-xs leading-relaxed text-ink-4">
                  {t("github.fallbackNotice")}
                </p>
              ) : null}
            </div>
            <Button
              variant="outline"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              icon={GithubIcon}
              className="flex-none"
            >
              {t("github.viewProfile")}
            </Button>
          </GlassCard>
        </motion.div>

        {/* Contribution graph */}
        <motion.div variants={item}>
          <GlassCard variant="flat" hover={false} className="p-7 md:p-8">
            <h3 className="font-display text-xl font-semibold text-ink">
              {t("github.contributionTitle")}
            </h3>
            <div className="mt-6 overflow-x-auto pb-2">
              <img
                src={`https://ghchart.rshah.org/3b82f6/${profile.githubUser}`}
                alt={t("github.contributionAlt")}
                loading="lazy"
                width="828"
                height="128"
                className="min-w-[640px] rounded-md opacity-95 invert-[0.91] hue-rotate-180"
              />
            </div>
            {failed ? (
              <p className="mt-5 flex items-center gap-2 text-xs text-ink-3">
                <CircleAlert size={14} aria-hidden="true" className="text-ink-4" />
                {t("github.fallbackNotice")}
              </p>
            ) : null}
          </GlassCard>
        </motion.div>

        {/* Public repositories — real data only; live stats come from the
            public API above, never invented */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {githubRepos.map((repo) => {
            const copy = t(`github.items.${repo.id}`, { returnObjects: true });
            return (
              <motion.div key={repo.id} variants={item}>
                <a
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full"
                >
                  <GlassCard variant="flat" className="flex h-full flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="min-w-0 truncate font-mono text-base font-semibold text-ink transition-colors duration-300 group-hover:text-accent-light">
                        {repo.name}
                      </h4>
                      <ArrowUpRight
                        aria-hidden="true"
                        size={17}
                        className="flex-none text-ink-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-light rtl-flip group-hover:rtl:-translate-x-0.5"
                      />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink-2">
                      {copy?.desc}
                    </p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 text-xs text-ink-3">
                      <span className="flex items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 rounded-full"
                          style={{
                            background: LANG_COLORS[repo.language] || "rgba(255,255,255,0.3)",
                            boxShadow: `0 0 8px ${LANG_COLORS[repo.language] || "rgba(255,255,255,0.3)"}44`,
                          }}
                        />
                        {repo.language}
                      </span>
                      <span className="font-mono">
                        {t("github.updated")}: {copy?.updated}
                      </span>
                      {repo.live ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-success/40 px-2 py-0.5 font-medium text-success">
                          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-success" />
                          {t("github.live")}
                        </span>
                      ) : null}
                    </div>
                  </GlassCard>
                </a>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </Section>
  );
}
