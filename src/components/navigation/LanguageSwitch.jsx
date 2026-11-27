import { useTranslation } from "react-i18next";
import { LANGS, changeLanguage } from "../../i18n/index.js";

/** Segmented EN / عربي switch — updates lang, dir and font stack app-wide. */
export default function LanguageSwitch() {
  const { i18n, t } = useTranslation();

  return (
    <div
      role="group"
      aria-label={t("common.language")}
      className="flex items-center rounded-full border border-line bg-white/[0.04] p-1"
    >
      {LANGS.map((lang) => {
        const active = i18n.language === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => changeLanguage(lang.code)}
            aria-pressed={active}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-300 ${
              active ? "bg-white/10 text-ink" : "text-ink-3 hover:text-ink-2"
            }`}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
}
