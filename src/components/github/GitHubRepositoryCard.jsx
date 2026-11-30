import { useTranslation } from "react-i18next";
import { ArrowUpRight, ExternalLink, Star, GitFork } from "lucide-react";
import { Github as GithubIcon } from "../ui/BrandIcons.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import {
  formatCount,
  formatRelativeDate,
  resolveDemoUrl,
} from "../../services/github.js";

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
  Shell: "#89e051",
  Java: "#b07219",
};

const actionClass =
  "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-ring";

/**
 * One public repository (brief §5). Data comes exclusively from the API
 * snapshot — the description, counts and dates are never edited or invented;
 * a missing description renders an explicit placeholder. Two actions when a
 * verified deployment exists (GitHub + Live Demo), one otherwise.
 */
export default function GitHubRepositoryCard({ repo }) {
  const { t, i18n } = useTranslation();
  const locale = i18n.language;
  const demoUrl = resolveDemoUrl(repo);
  const langColor = LANG_COLORS[repo.language] || "rgba(255,255,255,0.3)";

  return (
    <GlassCard variant="flat" className="flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h4
            className="truncate font-mono text-base font-semibold text-ink"
            title={repo.fullName}
          >
            {repo.name}
          </h4>
          <span className="mt-1.5 inline-flex items-center rounded-full border border-line px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-ink-3">
            {t("github.repo.public")}
          </span>
        </div>
        <GithubIcon
          aria-hidden="true"
          size={17}
          className="mt-1 flex-none text-ink-3"
        />
      </div>

      <p className="mt-3 line-clamp-2 min-h-[2.5rem] text-sm leading-relaxed text-ink-2">
        {repo.description || t("github.repo.noDescription")}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-3">
        {repo.language ? (
          <span className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full"
              style={{
                background: langColor,
                boxShadow: `0 0 8px ${langColor}44`,
              }}
            />
            {repo.language}
          </span>
        ) : null}
        <span className="flex items-center gap-1 font-mono">
          <Star aria-hidden="true" size={13} />
          {formatCount(repo.stars, locale)}
        </span>
        <span className="flex items-center gap-1 font-mono">
          <GitFork aria-hidden="true" size={13} />
          {formatCount(repo.forks, locale)}
        </span>
        {repo.updatedAt ? (
          <time dateTime={repo.updatedAt} className="font-mono">
            {t("github.updated")}: {formatRelativeDate(repo.updatedAt, locale)}
          </time>
        ) : null}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
        <a
          href={repo.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${actionClass} border-line text-ink-2 hover:border-accent/50 hover:text-accent-light`}
          aria-label={`${repo.fullName} — GitHub ${t("github.externalHint")}`}
        >
          <GithubIcon aria-hidden="true" size={13} />
          {t("github.repo.view")}
        </a>
        {demoUrl ? (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${actionClass} border-success/40 text-success hover:bg-success/10`}
            aria-label={`${repo.fullName} — ${t("github.repo.liveDemo")} ${t("github.externalHint")}`}
          >
            <ArrowUpRight aria-hidden="true" size={13} className="rtl-flip" />
            {t("github.repo.liveDemo")}
            <ExternalLink aria-hidden="true" size={12} className="opacity-60" />
          </a>
        ) : null}
      </div>
    </GlassCard>
  );
}
