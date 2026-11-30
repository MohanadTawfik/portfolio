import { useTranslation } from "react-i18next";
import { CircleAlert } from "lucide-react";
import { Github as GithubIcon } from "../ui/BrandIcons.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import Button from "../ui/Button.jsx";
import { profile } from "../../data/profile.js";

/**
 * Graceful failure state (brief §12): a short professional message and a
 * direct path to GitHub. No technical error text, no invented numbers — the
 * contribution graph above still renders from its own independent service.
 */
export default function GitHubErrorState() {
  const { t } = useTranslation();

  return (
    <GlassCard
      variant="flat"
      hover={false}
      className="flex flex-col items-center gap-4 px-6 py-12 text-center"
      role="status"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-accent-soft">
        <CircleAlert aria-hidden="true" size={20} className="text-accent-light" />
      </span>
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">
          {t("github.error.title")}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-3">
          {t("github.error.message")}
        </p>
      </div>
      <Button
        variant="outline"
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        icon={GithubIcon}
        className="mt-1"
      >
        {t("github.error.viewProfile")}
      </Button>
    </GlassCard>
  );
}
