import { useTranslation } from "react-i18next";

/**
 * Language filter chips (brief §7). Languages are derived from the live
 * repository set — a filter never appears for a language that has no
 * repository. Plain buttons with `aria-pressed`, fully keyboard operable.
 */
export default function GitHubLanguageFilter({ languages, active, onChange }) {
  const { t } = useTranslation();

  const chip = (label, isActive, onClick, count) => (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-ring ${
        isActive
          ? "border-accent/60 bg-accent-soft text-accent-light"
          : "border-line text-ink-3 hover:border-white/20 hover:text-ink-2"
      }`}
    >
      {label}
      {typeof count === "number" ? (
        <span aria-hidden="true" className="font-mono text-[10px] opacity-70">
          {count}
        </span>
      ) : null}
    </button>
  );

  return (
    <div
      role="group"
      aria-label={t("github.filter.groupAria")}
      className="flex flex-wrap items-center gap-2"
    >
      {chip(t("github.filter.all"), active === null, () => onChange(null))}
      {languages.map(({ language, count }) =>
        chip(language, active === language, () => onChange(language), count)
      )}
    </div>
  );
}
