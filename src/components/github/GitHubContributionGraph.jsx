import { useState } from "react";
import { useTranslation } from "react-i18next";
import GlassCard from "../ui/GlassCard.jsx";
import { profile } from "../../data/profile.js";

/**
 * Real contribution history (brief §4) via the GitHub-compatible rendering
 * service (rshah/ghchart — public contribution data, blue #3b82f6). The
 * approved dark-theme treatment (invert + hue-rotate) is preserved exactly.
 * A short skeleton fills the space until the image reports `loaded`, so the
 * card never shows an empty box (brief §11).
 */
export default function GitHubContributionGraph() {
  const { t } = useTranslation();
  const [loaded, setLoaded] = useState(false);

  return (
    <GlassCard variant="flat" hover={false} className="p-7 md:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-xl font-semibold text-ink">
          {t("github.contributionTitle")}
        </h3>
        <p className="hidden text-xs text-ink-4 sm:block">
          @{profile.githubUser}
        </p>
      </div>
      <div className="relative mt-6 overflow-x-auto pb-2">
        {!loaded ? (
          <div
            aria-hidden="true"
            className="absolute inset-0 min-h-[128px] animate-pulse rounded-md bg-white/[0.03] motion-reduce:animate-none"
          />
        ) : null}
        <img
          src={`https://ghchart.rshah.org/3b82f6/${profile.githubUser}`}
          alt={t("github.contributionAlt")}
          loading="lazy"
          width="828"
          height="128"
          onLoad={() => setLoaded(true)}
          className={`min-w-[640px] rounded-md opacity-95 transition-opacity duration-500 invert-[0.91] hue-rotate-180 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </GlassCard>
  );
}
