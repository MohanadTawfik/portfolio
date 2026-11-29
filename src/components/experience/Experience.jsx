import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ChevronRight } from "lucide-react";
import GlassCard from "../ui/GlassCard.jsx";
import SectionHeader from "../ui/SectionHeader.jsx";
import { Section } from "../layout/Section.jsx";
import { experience } from "../../data/experience.js";
import { useStagger, useStaggerItem, VIEWPORT } from "../../lib/motion.js";

/**
 * Experience (Phase 19 + scroll upgrade): editorial timeline — role, company,
 * period, summary, concise bullets and tech chips. The rail fills with blue
 * light as you scroll (scroll-linked transform only, native scroll untouched)
 * and the item nearest the viewport center reads as active while the others
 * gently mute (§13). Measurable outcomes only, never invented.
 */
export default function Experience() {
  const { t } = useTranslation();
  const parent = useStagger(0.12, 0.05);
  const item = useStaggerItem();
  const railRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 78%", "end 55%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef([]);

  /* Active item = the one crossing the viewport's center band */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveIdx(Number(entry.target.dataset.idx || 0));
          }
        }
      },
      { rootMargin: "-42% 0px -42% 0px" }
    );
    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <Section id="experience" labelledBy="experience-title" pad="py-20 md:py-28">
      <SectionHeader
        id="experience-title"
        eyebrow={t("experience.label")}
        title={t("experience.title")}
      />

      <div className="relative mt-14" ref={railRef}>
        <div aria-hidden="true" className="timeline-rail hidden md:block" />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: fill }}
          className="timeline-rail-fill hidden md:block"
        />
        <motion.ol
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="space-y-6"
        >
          {experience.map((job, idx) => {
            const copy = t(`experience.items.${job.id}`, { returnObjects: true });
            const bullets = Array.isArray(copy?.bullets) ? copy.bullets : [];
            return (
              <motion.li
                key={job.id}
                variants={item}
                data-idx={idx}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                data-muted={idx !== activeIdx}
                className="exp-item relative md:ps-12"
              >
                <span
                  aria-hidden="true"
                  className={`absolute start-0 top-9 hidden h-3.5 w-3.5 rounded-full border-2 transition-shadow duration-500 md:block ${
                    job.current || idx === activeIdx
                      ? "border-accent-light bg-accent shadow-[0_0_16px_rgba(59,130,246,0.35)]"
                      : "border-ink-4 bg-elevated"
                  }`}
                />
                <GlassCard variant="flat" className="p-7 md:p-9">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="badge border-white/10 font-mono text-[12px] font-medium tracking-wide text-ink-2">
                      {copy?.period}
                    </span>
                    {job.current ? (
                      <span className="badge text-xs text-success">
                        <span aria-hidden="true" className="pulse-dot h-2 w-2 rounded-full bg-success" />
                        {t("experience.current")}
                      </span>
                    ) : null}
                    {job.badgeKey ? (
                      <span className="badge border-accent/30 text-xs text-accent-light">
                        {t(`experience.badges.${job.badgeKey}`)}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                    {copy?.role}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-accent-light">
                    {copy?.company}
                  </p>

                  {bullets.length ? (
                    <ul className="mt-6 space-y-3.5 border-t border-white/5 pt-5">
                      {bullets.map((line) => (
                        <li key={line} className="flex gap-3 text-sm leading-relaxed text-ink-2">
                          <ChevronRight
                            aria-hidden="true"
                            size={15}
                            className="mt-1 flex-none text-accent/70 rtl-flip"
                          />
                          {line}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {job.tech?.length ? (
                    <ul className="mt-7 flex flex-wrap gap-2 border-t border-white/5 pt-6">
                      {job.tech.map((tech) => (
                        <li key={tech} className="chip">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </GlassCard>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </Section>
  );
}
