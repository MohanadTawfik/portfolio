import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { MonitorSmartphone, Server, Database, Sparkles, Wrench } from "lucide-react";
import GlassCard from "../ui/GlassCard.jsx";
import SectionHeader from "../ui/SectionHeader.jsx";
import { Section } from "../layout/Section.jsx";
import { skills } from "../../data/skills.js";
import { useStagger, useStaggerItem, VIEWPORT } from "../../lib/motion.js";

const ICONS = {
  MonitorSmartphone,
  Server,
  Database,
  Sparkles,
  Wrench,
};

/**
 * Expertise (Phase 18): structured visual categories in an asymmetric Bento,
 * chips instead of fake proficiency bars. Span values come from the data file.
 */
export default function Expertise() {
  const { t } = useTranslation();
  const parent = useStagger(0.08, 0.05);
  const item = useStaggerItem();

  return (
    <Section id="expertise" labelledBy="expertise-title" pad="py-20 md:py-28">
      <SectionHeader
        id="expertise-title"
        eyebrow={t("expertise.label")}
        title={t("expertise.title")}
        subtitle={t("expertise.subtitle")}
      />

      <motion.div
        variants={parent}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="mt-14 grid gap-6 md:grid-cols-6"
      >
        {skills.map((category, i) => {
          const Icon = ICONS[category.icon] || Wrench;
          const copy = t(`expertise.cats.${category.id}`, { returnObjects: true });
          return (
            <motion.div
              key={category.id}
              variants={item}
              className={category.span || "md:col-span-2"}
            >
              <GlassCard variant="flat" className="group h-full p-7 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="icon-bubble transition-transform duration-500 group-hover:scale-[1.06]">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {copy?.title}
                    </h3>
                  </div>
                  <span aria-hidden="true" className="cat-index mt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-4 min-h-10 text-sm leading-relaxed text-ink-3">
                  {copy?.desc}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
