import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { BookOpen, ExternalLink, Lock } from "lucide-react";
import { Github } from "../ui/BrandIcons.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import Button from "../ui/Button.jsx";
import SectionHeader from "../ui/SectionHeader.jsx";
import { Section } from "../layout/Section.jsx";
import ProjectVisual from "./ProjectVisual.jsx";
import ProjectDetail from "./ProjectDetail.jsx";
import { projects, projectCategories } from "../../data/projects.js";
import { useStagger, useStaggerItem, useTilt, VIEWPORT } from "../../lib/motion.js";

/**
 * Selected projects — curated product showcase with category filters,
 * status/metric badges and real links only. Confidential work renders a muted
 * note instead of dead CTAs; private repositories are never linked. Every
 * card opens a case-study dialog built strictly from the same real data.
 */
export default function Projects() {
  const { t } = useTranslation();
  const parent = useStagger(0.1, 0.05);
  const item = useStaggerItem();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const filters = useMemo(() => {
    /* Category registry lives in the data layer — the UI only prepends "all". */
    const order = ["all", ...projectCategories];
    return order
      .map((key) => ({
        key,
        count: key === "all" ? projects.length : projects.filter((p) => p.category === key).length,
      }))
      .filter((f) => f.key === "all" || f.count > 0);
  }, []);

  const featured = projects.find((p) => p.featured);
  const visibleFeatured = filter === "all" || featured?.category === filter ? featured : null;
  const rest = projects
    .filter((p) => !p.featured)
    .filter((p) => filter === "all" || p.category === filter);
  /* For the screen-reader live region — includes the featured card when it
     matches the active filter. */
  const visibleCount = rest.length + (visibleFeatured ? 1 : 0);

  /* One action row per card: case study first, then real links, or the
     confidentiality note when there are no links. */
  const renderActions = (project) => {
    const { links, confidential } = project;
    return (
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button variant="outline" icon={BookOpen} onClick={() => setSelected(project)}>
          {t("projects.caseStudy")}
        </Button>
        {links?.demo ? (
          <Button
            variant="outline"
            href={links.demo}
            target="_blank"
            rel="noopener noreferrer"
            icon={ExternalLink}
          >
            {t("projects.demo")}
          </Button>
        ) : null}
        {links?.repo ? (
          <Button
            variant="ghost"
            href={links.repo}
            target="_blank"
            rel="noopener noreferrer"
            icon={Github}
          >
            {t("projects.source")}
          </Button>
        ) : null}
        {confidential && !(links?.demo || links?.repo) ? (
          <p className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-4 py-2 text-xs font-medium text-ink-3">
            <Lock size={13} aria-hidden="true" />
            {t("projects.confidential")}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <Section id="projects" labelledBy="projects-title" pad="py-20 md:py-28">
      <SectionHeader
        id="projects-title"
        eyebrow={t("projects.label")}
        title={t("projects.title")}
        subtitle={t("projects.subtitle")}
      />

      {/* Category filters — segmented control with a sliding indicator. The
          live region below announces the result count to screen readers. */}
      <div className="seg mt-10 w-fit max-w-full flex-wrap" role="group" aria-label={t("projects.label")}>
        {filters.map(({ key, count }) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            aria-pressed={filter === key}
            className="seg-btn"
          >
            {filter === key ? (
              <motion.span
                layoutId="seg-indicator"
                className="seg-indicator"
                aria-hidden="true"
                transition={{ type: "spring", stiffness: 420, damping: 38 }}
              />
            ) : null}
            <span className="relative z-10 inline-flex items-center gap-2">
              {t(`projects.filters.${key}`)}
              <span className="seg-count">{count}</span>
            </span>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {t("projects.showing", { count: visibleCount })}
      </p>

      <motion.div
        variants={parent}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="mt-8 grid gap-6 md:grid-cols-2"
      >
        {/* Featured case-study — the dominant surface of the section (§8) */}
        {visibleFeatured ? (
          <motion.div variants={item} className="group min-w-0 md:col-span-2">
            <GlassCard hover={false} className="group overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="relative flex items-center border-b border-line p-6 md:p-8 lg:min-h-[420px] lg:border-b-0 lg:border-e">
                  <FeaturedVisual>
                    <ProjectVisual variant={visibleFeatured.visual} fill />
                  </FeaturedVisual>
                </div>

                <div className="flex flex-col justify-center p-7 md:p-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="eyebrow py-1.5">{t("projects.featured")}</span>
                    <span className="badge text-xs text-ink-3">
                      {t(`projects.filters.${visibleFeatured.category}`)}
                    </span>
                    <span className="badge text-xs text-ink-3">
                      {t(`projects.status.${visibleFeatured.status}`)}
                    </span>
                    {visibleFeatured.badge ? (
                      <span className="badge border-accent/40 bg-accent-soft px-3.5 py-1.5 text-xs font-semibold text-accent-light">
                        {visibleFeatured.badge}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-6 font-display text-3xl font-semibold leading-[1.12] tracking-display text-ink md:text-[2.6rem]">
                    {t(`projects.items.${visibleFeatured.id}.title`)}
                  </h3>
                  <p className="mt-2 font-mono text-xs font-medium tracking-wide text-ink-3">
                    {t(`projects.items.${visibleFeatured.id}.period`)}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-ink-2">
                    {t(`projects.items.${visibleFeatured.id}.summary`)}
                  </p>

                  <ul className="mt-7 space-y-3">
                    {(t(`projects.items.${visibleFeatured.id}.highlights`, { returnObjects: true }) || []).map(
                      (line) => (
                        <li
                          key={line}
                          className="flex gap-3 text-sm leading-relaxed text-ink-2"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.45rem] h-1.5 w-1.5 flex-none rounded-full bg-accent/80"
                          />
                          {line}
                        </li>
                      )
                    )}
                  </ul>

                  <ul className="mt-7 flex flex-wrap gap-2">
                    {visibleFeatured.tech.map((tech) => (
                      <li key={tech} className="chip">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {renderActions(visibleFeatured)}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ) : null}

        {/* Supporting Bento — two medium cards lead, the rest compact (§9);
            the last card completes the row */}
        <AnimatePresence mode="popLayout" initial={false}>
          {rest.map((project, idx) => {
            const completesRow =
              rest.length % 2 === 1 && idx === rest.length - 1 ? "md:col-span-2" : "";
            const medium = idx < 2 && !completesRow;
            return (
              <motion.div
                key={project.id}
                variants={item}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className={`${completesRow} min-w-0`}
              >
                <GlassCard
                  variant="flat"
                  className={`group flex h-full flex-col ${
                    medium ? "p-6 md:p-7" : "p-5 md:p-6"
                  } ${completesRow ? "lg:flex-row lg:gap-10" : ""}`}
                >
                  <div className={`relative flex min-w-0 items-center overflow-hidden ${completesRow ? "lg:w-[44%] lg:flex-none" : ""}`}>
                    <ProjectVisual variant={project.visual} fill={Boolean(completesRow)} />
                  </div>
                  <div className={`flex min-w-0 flex-1 flex-col ${completesRow ? "lg:justify-center" : ""}`}>
                    <div className="flex flex-wrap items-center gap-2.5 pt-6">
                      <span className="badge text-xs text-ink-3">
                        {t(`projects.filters.${project.category}`)}
                      </span>
                      <span className="badge text-xs text-ink-3">
                        {t(`projects.status.${project.status}`)}
                      </span>
                      {project.badge ? (
                        <span className="badge border-accent/30 text-xs text-accent-light">
                          {project.badge}
                        </span>
                      ) : null}
                    </div>
                    <h3
                      className={`mt-4 font-display font-semibold text-ink ${
                        medium ? "text-2xl" : "text-xl"
                      }`}
                    >
                      {t(`projects.items.${project.id}.title`)}
                    </h3>
                    <p className={`mt-1.5 font-mono text-[11px] font-medium tracking-wide text-ink-3 ${completesRow ? "lg:mt-1" : ""}`}>
                      {t(`projects.items.${project.id}.period`)}
                    </p>
                    <p className={`mt-3 leading-relaxed text-ink-2 ${medium ? "text-sm" : "text-[13px]"}`}>
                      {t(`projects.items.${project.id}.summary`)}
                    </p>
                    <ul className={`flex flex-wrap gap-2 ${medium ? "mt-5" : "mt-4"}`}>
                      {project.tech.map((tech) => (
                        <li key={tech} className="chip">
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-2">
                      {renderActions(project)}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Case-study dialog — same real data, no new content */}
      <AnimatePresence>
        {selected ? <ProjectDetail project={selected} onClose={() => setSelected(null)} /> : null}
      </AnimatePresence>
    </Section>
  );
}

/**
 * Featured visual reacts subtly to the pointer (±2°) — enough to feel alive,
 * far from gimmick territory. Static on touch and reduced motion.
 */
function FeaturedVisual({ children }) {
  const tilt = useTilt(2);
  return (
    <motion.div
      {...tilt}
      className={`perspective w-full ${tilt.enabled ? "depth-layer" : ""}`}
    >
      {children}
    </motion.div>
  );
}
