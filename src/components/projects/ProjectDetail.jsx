import { useRef } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ExternalLink, Lock, X } from "lucide-react";
import { Github } from "../ui/BrandIcons.jsx";
import Button from "../ui/Button.jsx";
import ProjectVisual from "./ProjectVisual.jsx";
import { useDialogA11y } from "../../lib/useDialogA11y.js";
import { EASE } from "../../lib/motion.js";

/**
 * Project detail dialog — opens a case-study view over the existing card
 * grid. Every section renders ONLY from real data (projects.js + i18n):
 * overview (summary), highlights, technology, and a result line for numeric
 * metrics. Non-numeric badges stay in the header. Private work shows its
 * confidentiality status instead of dead links.
 */
export default function ProjectDetail({ project, onClose }) {
  const { t } = useTranslation();
  const panelRef = useRef(null);
  useDialogA11y(panelRef, Boolean(project), onClose);

  if (!project) return null;

  const copy = t(`projects.items.${project.id}`, { returnObjects: true }) || {};
  const highlights = Array.isArray(copy.highlights) ? copy.highlights : [];
  const metric = project.badge && /\d/.test(project.badge) ? project.badge : null;
  const headerBadge = !metric ? project.badge : null;

  const sectionLabel = "text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3";

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-base/85 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: EASE }}
    >
      <motion.div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pd-title"
        onClick={(event) => event.stopPropagation()}
        initial={{ opacity: 0, y: 26, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.32, ease: EASE }}
        className="card card-flat flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden !rounded-3xl"
      >
        {/* Case-study banner — reuses the card's abstract artwork */}
        <div className="relative h-40 flex-none border-b border-line sm:h-48">
          <ProjectVisual variant={project.visual} fill />
          <button
            type="button"
            onClick={onClose}
            aria-label={t("common.close")}
            className="absolute end-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-black/60 text-ink-2 backdrop-blur-sm transition-colors hover:border-white/25 hover:text-ink"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="badge text-xs text-ink-3">
              {t(`projects.filters.${project.category}`)}
            </span>
            <span className="badge text-xs text-ink-3">
              {t(`projects.status.${project.status}`)}
            </span>
            {headerBadge ? (
              <span className="badge border-accent/30 text-xs text-accent-light">
                {headerBadge}
              </span>
            ) : null}
          </div>

          <h2
            id="pd-title"
            className="mt-4 font-display text-2xl font-semibold tracking-display text-ink sm:text-[1.7rem]"
          >
            {copy.title}
          </h2>
          <p className="mt-2 text-xs font-medium tracking-wide text-ink-3">{copy.period}</p>

          {/* Overview */}
          <p className={`mt-7 ${sectionLabel}`}>{t("projects.modal.overview")}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink-2">{copy.summary}</p>

          {/* Highlights — real outcome bullets from the live site */}
          {highlights.length ? (
            <>
              <p className={`mt-7 ${sectionLabel}`}>{t("projects.modal.highlights")}</p>
              <ul className="mt-3 space-y-2.5">
                {highlights.map((line) => (
                  <li key={line} className="flex gap-3 text-sm leading-relaxed text-ink-2">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45rem] h-1.5 w-1.5 flex-none rounded-full bg-accent/80"
                    />
                    {line}
                  </li>
                ))}
              </ul>
            </>
          ) : null}

          {/* Result — only numeric, real metrics */}
          {metric ? (
            <>
              <p className={`mt-7 ${sectionLabel}`}>{t("projects.modal.result")}</p>
              <p className="mt-3 inline-flex items-center rounded-xl border border-accent/30 bg-accent-soft px-4 py-2.5 font-display text-lg font-semibold text-accent-light">
                {metric}
              </p>
            </>
          ) : null}

          {/* Technology */}
          <p className={`mt-7 ${sectionLabel}`}>{t("projects.modal.tech")}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>

          {/* Actions — real links only; confidential work says so */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
            {project.links?.demo ? (
              <Button
                variant="outline"
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                icon={ExternalLink}
              >
                {t("projects.demo")}
              </Button>
            ) : null}
            {project.links?.repo ? (
              <Button
                variant="ghost"
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                icon={Github}
              >
                {t("projects.source")}
              </Button>
            ) : null}
            {project.confidential && !(project.links?.demo || project.links?.repo) ? (
              <p className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-4 py-2 text-xs font-medium text-ink-3">
                <Lock size={13} aria-hidden="true" />
                {t("projects.confidential")}
              </p>
            ) : null}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
