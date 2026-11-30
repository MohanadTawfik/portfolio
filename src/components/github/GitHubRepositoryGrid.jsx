import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import GitHubRepositoryCard from "./GitHubRepositoryCard.jsx";
import { useStagger, useStaggerItem, VIEWPORT } from "../../lib/motion.js";

const SORTS = [
  { key: "updated", value: (a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || "") },
  { key: "stars", value: (a, b) => b.stars - a.stars },
  { key: "forks", value: (a, b) => b.forks - a.forks },
  { key: "name", value: (a, b) => a.name.localeCompare(b.name) },
];

/**
 * Responsive repository grid (brief §5/§6): 3 columns desktop, 2 tablet,
 * 1 mobile; minimal sort control (a native select — keyboard-operable and
 * RTL-safe by default). The visible summary line doubles as the
 * screen-reader live region for filter/sort changes.
 */
export default function GitHubRepositoryGrid({ repos, totalCount, sortKey, onSortChange }) {
  const { t } = useTranslation();
  const parent = useStagger(0.08, 0.04);
  const item = useStaggerItem();

  const compare = SORTS.find((s) => s.key === sortKey) || SORTS[0];
  const sorted = [...repos].sort(compare.value);

  return (
    <div>
      {/* Toolbar: summary doubles as the polite live region */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="text-xs text-ink-3">
          {t("github.grid.summary", { shown: sorted.length, total: totalCount })}
        </p>
        <label className="relative inline-flex items-center">
          <span className="sr-only">{t("github.sort.label")}</span>
          <select
            value={sortKey}
            onChange={(e) => onSortChange(e.target.value)}
            className="h-9 appearance-none rounded-lg border border-line bg-white/[0.03] py-0 pe-8 ps-3 text-xs text-ink-2 outline-none transition-colors duration-300 hover:border-white/20 focus-visible:outline-2 focus-visible:outline-ring"
          >
            {SORTS.map(({ key }) => (
              <option key={key} value={key} className="bg-surface text-ink">
                {t(`github.sort.${key}`)}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            size={14}
            className="pointer-events-none absolute end-2.5 text-ink-3"
          />
        </label>
      </div>

      {sorted.length === 0 ? (
        <p className="rounded-xl border border-line bg-white/[0.02] px-5 py-8 text-center text-sm text-ink-3">
          {t("github.grid.empty")}
        </p>
      ) : (
        <motion.div
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {sorted.map((repo) => (
            <motion.div key={repo.fullName} variants={item} className="h-full">
              <GitHubRepositoryCard repo={repo} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
