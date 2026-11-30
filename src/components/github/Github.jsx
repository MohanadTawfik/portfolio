import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { CircleAlert } from "lucide-react";
import SectionHeader from "../ui/SectionHeader.jsx";
import { Section } from "../layout/Section.jsx";
import GitHubStats from "./GitHubStats.jsx";
import GitHubContributionGraph from "./GitHubContributionGraph.jsx";
import GitHubLanguageFilter from "./GitHubLanguageFilter.jsx";
import GitHubRepositoryGrid from "./GitHubRepositoryGrid.jsx";
import GitHubSkeleton from "./GitHubSkeleton.jsx";
import GitHubErrorState from "./GitHubErrorState.jsx";
import { useFadeUp } from "../../lib/motion.js";
import {
  loadGitHubData,
  repoLanguages,
} from "../../services/github.js";

/**
 * GitHub section (Phase 6 rebuild): a live, GitHub-powered developer
 * dashboard. All data flows through services/github.js — public API only,
 * session-cached with stale-while-revalidate, public originals only, and a
 * graceful degradation path for every failure mode:
 *
 *   no cache + fetch fails  → GitHubErrorState (+ graph, which is independent)
 *   cache + fetch fails     → cached content + fallbackNotice line
 *   loading, no cache       → GitHubSkeleton
 *
 * The static repository list (data/repos.js) is gone: new public repos and
 * metadata changes appear automatically after the next revalidation.
 */
export default function Github() {
  const { t } = useTranslation();
  const fade = useFadeUp();

  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState(null);
  const [phase, setPhase] = useState("loading"); // loading | ready | error
  const [notice, setNotice] = useState(false);
  const [language, setLanguage] = useState(null);
  const [sortKey, setSortKey] = useState("updated");
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    loadGitHubData().then((result) => {
      if (!mounted.current) return;
      const { user: u, repos: r, errors } = result;
      setUser(u);
      setRepos(r);
      if (u === null && r === null) {
        setPhase("error");
      } else {
        setPhase("ready");
        /* Any error means what we rendered may be stale or partial — say so. */
        setNotice(errors.length > 0);
      }
    });
    return () => {
      mounted.current = false;
    };
  }, []);

  const languages = useMemo(() => repoLanguages(repos || []), [repos]);

  const visible = useMemo(
    () =>
      (repos || []).filter((r) => language === null || r.language === language),
    [repos, language]
  );

  const showSkeleton = phase === "loading" && user === null && repos === null;
  const showError = phase === "error";

  return (
    <Section id="github" labelledBy="github-title" pad="py-20 md:py-28">
      <SectionHeader
        id="github-title"
        eyebrow={t("github.label")}
        title={t("github.title")}
        subtitle={t("github.subtitle")}
      />

      <motion.div
        variants={fade}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px 0px" }}
        className="mt-14 space-y-6"
      >
        {showSkeleton ? <GitHubSkeleton /> : null}

        {showError ? <GitHubErrorState /> : null}

        {!showSkeleton && !showError ? (
          <>
            <GitHubStats user={user} repoList={repos} />

            <GitHubContributionGraph />

            {notice ? (
              <p className="flex items-center gap-2 text-xs text-ink-3">
                <CircleAlert size={14} aria-hidden="true" className="text-ink-4" />
                {t("github.fallbackNotice")}
              </p>
            ) : null}

            <div className="pt-2">
              <GitHubLanguageFilter
                languages={languages}
                active={language}
                onChange={setLanguage}
              />
            </div>

            <GitHubRepositoryGrid
              repos={visible}
              totalCount={(repos || []).length}
              sortKey={sortKey}
              onSortChange={setSortKey}
            />

            <p className="text-[11px] text-ink-4">{t("github.dataSource")}</p>
          </>
        ) : null}
      </motion.div>
    </Section>
  );
}
