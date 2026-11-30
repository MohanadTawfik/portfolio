import { useTranslation } from "react-i18next";

/**
 * Loading skeletons (brief §11) shaped like the real content — a stats strip,
 * a toolbar row and six repository cards — so layout never jumps when data
 * lands. Pure CSS pulse (Framer not needed); disabled under reduced motion.
 */
export default function GitHubSkeleton() {
  const { t } = useTranslation();
  const pulse = "animate-pulse rounded-md bg-white/[0.05] motion-reduce:animate-none";

  return (
    <div role="status" aria-live="polite" aria-label={t("github.loading")}>
      {/* stats strip */}
      <div className="flex flex-col gap-6 rounded-2xl border border-line bg-white/[0.02] p-7 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="space-y-2">
              <div className={`h-8 w-14 ${pulse}`} />
              <div className={`h-3 w-20 ${pulse}`} />
            </div>
          ))}
        </div>
        <div className={`h-10 w-44 rounded-lg ${pulse}`} />
      </div>

      {/* contribution graph */}
      <div className="mt-6 rounded-2xl border border-line bg-white/[0.02] p-7 md:p-8">
        <div className={`h-5 w-56 ${pulse}`} />
        <div className={`mt-6 h-32 w-full ${pulse}`} />
      </div>

      {/* toolbar */}
      <div className={`mt-8 h-9 w-full max-w-md ${pulse}`} />

      {/* repository cards */}
      <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-line bg-white/[0.02] p-6"
          >
            <div className={`h-5 w-36 ${pulse}`} />
            <div className={`mt-2 h-4 w-16 rounded-full ${pulse}`} />
            <div className="mt-4 space-y-2">
              <div className={`h-3 w-full ${pulse}`} />
              <div className={`h-3 w-4/5 ${pulse}`} />
            </div>
            <div className="mt-5 flex gap-3">
              <div className={`h-4 w-20 ${pulse}`} />
              <div className={`h-4 w-14 ${pulse}`} />
            </div>
            <div className="mt-6 flex gap-2">
              <div className={`h-8 w-32 rounded-lg ${pulse}`} />
              <div className={`h-8 w-24 rounded-lg ${pulse}`} />
            </div>
          </div>
        ))}
      </div>

      <p className="sr-only">{t("github.loading")}</p>
    </div>
  );
}
