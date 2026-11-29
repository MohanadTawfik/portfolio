import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { MonitorSmartphone, Server, Database, Sparkles, Wrench, ChevronRight } from "lucide-react";
import GlassCard from "../ui/GlassCard.jsx";
import SectionHeader from "../ui/SectionHeader.jsx";
import { Section } from "../layout/Section.jsx";
import { skills } from "../../data/skills.js";
import { useStagger, useStaggerItem, useTilt, VIEWPORT } from "../../lib/motion.js";

const ICONS = {
  MonitorSmartphone,
  Server,
  Database,
  Sparkles,
  Wrench,
};

/* Capability relationships (§7) — editorial chains over existing categories,
   decorative only (aria-hidden). Node names reuse the site's own vocabulary
   and are localized so Arabic readers see Arabic terms. */
const FLOWS = [
  ["expertise.flows.frontend", "expertise.flows.api", "expertise.flows.backend", "expertise.flows.database"],
  ["expertise.flows.ai", "expertise.flows.nlp", "expertise.flows.model", "expertise.flows.analytics"],
];

/**
 * Expertise (Phase 18 + capability upgrade): structured visual categories in
 * an asymmetric Bento — oversized category numbers, subtle pointer tilt,
 * ambient cursor light and an editorial relationship strip. Chips instead of
 * fake proficiency bars. Span values come from the data file.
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
              <SkillCard
                icon={Icon}
                title={copy?.title}
                desc={copy?.desc}
                count={category.items.length}
                index={i}
              >
                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </SkillCard>
            </motion.div>
          );
        })}
      </motion.div>

      {/* How the capabilities connect — subtle editorial chains (§7) */}
      <div aria-hidden="true" className="mt-10 space-y-3">
        {FLOWS.map((chain) => (
          <div key={chain[0]} className="flex flex-wrap items-center gap-x-2 gap-y-2">
            {chain.map((node, ni) => (
              <span key={node} className="inline-flex items-center gap-2">
                {ni > 0 ? (
                  <ChevronRight size={14} className="flow-arrow rtl-flip" />
                ) : null}
                <span className="flow-node" data-primary={ni === 0} style={{ "--fi": ni }}>
                  {t(node)}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}

/**
 * One capability card. Tilt lives here (not in the map callback) so each card
 * owns its pointer spring — ±1.5° only, static on touch / reduced motion.
 */
function SkillCard({ icon: Icon, title, desc, count, index, children }) {
  const tilt = useTilt(1.5);

  return (
    <motion.div
      {...tilt}
      className={`perspective h-full ${tilt.enabled ? "depth-layer" : ""}`}
    >
      <GlassCard variant="flat" className="group h-full p-7 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="icon-bubble transition-transform duration-500 group-hover:scale-[1.06]">
              <Icon size={20} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-xl font-semibold text-ink">
                {title}
              </h3>
              <p className="mt-0.5 font-mono text-[11px] tracking-wide text-ink-4">
                {String(count).padStart(2, "0")} items
              </p>
            </div>
          </div>
          <span aria-hidden="true" className="cat-index mt-1">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <p className="mt-4 min-h-10 text-sm leading-relaxed text-ink-3">
          {desc}
        </p>
        {children}
      </GlassCard>
    </motion.div>
  );
}
