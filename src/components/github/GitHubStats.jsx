import { useTranslation } from "react-i18next";
import { Users, Star, GitFork, FolderGit2 } from "lucide-react";
import { Github as GithubIcon } from "../ui/BrandIcons.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import Button from "../ui/Button.jsx";
import { profile } from "../../data/profile.js";
import { formatCount } from "../../services/github.js";

/**
 * Live public profile statistics (brief §3). Every number comes from the
 * GitHub API via the service layer; a metric that was not obtained renders
 * as an em dash instead of an invented value. Star/fork totals are computed
 * across the repositories actually displayed (public originals).
 */
export default function GitHubStats({ user, repoList }) {
  const { t, i18n } = useTranslation();
  const locale = i18n.language;

  const metrics = [
    { key: "repos", value: user?.publicRepos, icon: FolderGit2 },
    { key: "followers", value: user?.followers, icon: Users },
    { key: "following", value: user?.following, icon: Users },
    ...(repoList
      ? [
          {
            key: "stars",
            value: repoList.reduce((s, r) => s + r.stars, 0),
            icon: Star,
          },
          {
            key: "forks",
            value: repoList.reduce((s, r) => s + r.forks, 0),
            icon: GitFork,
          },
        ]
      : []),
  ];

  return (
    <GlassCard
      variant="flat"
      className="flex flex-col gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-8"
    >
      <div className="min-w-0">
        <dl className="flex flex-wrap items-center gap-x-8 gap-y-5">
          {metrics.map(({ key, value, icon: Icon }) => (
            <div key={key} className="flex items-center gap-3">
              <Icon
                aria-hidden="true"
                size={18}
                className="flex-none text-accent-light/70"
              />
              <div>
                <dd className="font-display text-2xl font-semibold text-accent-light md:text-3xl">
                  {typeof value === "number" ? formatCount(value, locale) : "—"}
                </dd>
                <dt className="mt-0.5 text-xs text-ink-3">{t(`github.stats.${key}`)}</dt>
              </div>
            </div>
          ))}
        </dl>
      </div>
      <Button
        variant="outline"
        href={user?.profileUrl || profile.github}
        target="_blank"
        rel="noopener noreferrer"
        icon={GithubIcon}
        className="flex-none"
      >
        {t("github.viewProfile")}
      </Button>
    </GlassCard>
  );
}
