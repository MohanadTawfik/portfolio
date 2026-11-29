import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Quote, MapPin, Languages, GraduationCap, Trophy } from "lucide-react";
import GlassCard from "../ui/GlassCard.jsx";
import SectionHeader from "../ui/SectionHeader.jsx";
import { Section } from "../layout/Section.jsx";
import { profile } from "../../data/profile.js";
import { credentials } from "../../data/certifications.js";
import { useStagger, useStaggerItem, VIEWPORT } from "../../lib/motion.js";

/**
 * About as a Bento composition — no wall of text. Real blocks only:
 * introduction · engineering differentiator · focus areas · education ·
 * national award · languages · location. Education and award facts are
 * consumed from the credentials data (credentials.items.<id>) so they have
 * exactly one source, shared with the Credentials section.
 */
export default function About() {
  const { t } = useTranslation();
  const parent = useStagger(0.1, 0.05);
  const item = useStaggerItem();
  const focus = t("about.focus", { returnObjects: true });
  /* The About page frames the degree and the award as highlights; ids come
     from the same data file the Credentials section renders. */
  const education = t(`credentials.items.${credentials.education[0].id}`, { returnObjects: true });
  const award = t(
    `credentials.items.${credentials.certifications.find((c) => c.kind === "award").id}`,
    { returnObjects: true }
  );

  return (
    <Section id="about" labelledBy="about-title" pad="py-20 md:py-28">
      <SectionHeader
        id="about-title"
        eyebrow={t("about.label")}
        title={t("about.title")}
      />

      <motion.div
        variants={parent}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-12"
      >
        {/* Personal introduction — oversized editorial statement (§5).
            No internal label: the section eyebrow already names this block. */}
        <motion.div variants={item} className="lg:col-span-7">
          <GlassCard className="flex h-full flex-col justify-between p-8 md:p-10">
            <div>
              <p className="font-display text-2xl font-medium leading-snug tracking-display text-ink md:text-[1.75rem]">
                {t("about.intro")}
              </p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-2">
                {t("about.intro2")}
              </p>
            </div>
            <div className="mt-8 flex items-center gap-4 border-t border-white/5 pt-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-gradient-to-b from-accent-soft to-transparent font-display text-sm font-bold text-accent-light">
                {profile.initials}
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{profile.name}</p>
                <p className="text-sm text-ink-3">{t("footer.role")}</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* What sets my engineering apart */}
        <motion.div variants={item} className="lg:col-span-5">
          <GlassCard variant="flat" className="flex h-full flex-col p-8 md:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              {t("about.philosophyLabel")}
            </p>
            <Quote aria-hidden="true" size={26} className="mt-6 text-accent/70" />
            <p className="mt-4 text-lg leading-relaxed text-ink">
              {t("about.philosophy")}
            </p>
          </GlassCard>
        </motion.div>

        {/* What I focus on */}
        <motion.div variants={item} className="lg:col-span-7">
          <GlassCard variant="flat" className="h-full p-8 md:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              {t("about.focusLabel")}
            </p>
            <ul className="mt-7 flex flex-wrap gap-3">
              {(Array.isArray(focus) ? focus : []).map((label) => (
                <li
                  key={label}
                  className="rounded-full border border-line bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-ink-2 transition-colors duration-300 hover:border-accent/40 hover:text-ink"
                >
                  {label}
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>

        {/* Education — degree card with a clear scan order:
            degree → institution → specialization → period */}
        <motion.div variants={item} className="lg:col-span-5">
          <GlassCard variant="flat" className="flex h-full flex-col p-8 md:p-10">
            <div className="flex items-center gap-4">
              <span className="icon-bubble">
                <GraduationCap size={20} aria-hidden="true" />
              </span>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                {t("about.educationLabel")}
              </p>
            </div>
            <h3 className="mt-6 font-display text-xl font-semibold text-ink">
              {education?.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">
              {education?.org}
            </p>
            {education?.detail ? (
              <p className="mt-1.5 text-sm text-ink-3">{education.detail}</p>
            ) : null}
            <p className="mt-auto pt-4 font-mono text-xs font-medium tracking-wide text-accent-light">
              {education?.date}
            </p>
          </GlassCard>
        </motion.div>

        {/* National recognition — same scan order: title → context → date */}
        <motion.div variants={item} className="lg:col-span-5">
          <GlassCard variant="flat" className="flex h-full flex-col p-8 md:p-10">
            <div className="flex items-center gap-4">
              <span className="icon-bubble">
                <Trophy size={20} aria-hidden="true" />
              </span>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                {t("about.awardLabel")}
              </p>
            </div>
            <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-ink">
              {award?.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-3">
              {award?.org} · {award?.date}
              {award?.detail ? ` (${award.detail})` : ""}
            </p>
          </GlassCard>
        </motion.div>

        {/* Languages + location — one quiet card, fewer fragments (§5) */}
        <motion.div variants={item} className="lg:col-span-7">
          <GlassCard variant="flat" className="grid h-full gap-6 p-6 sm:grid-cols-2 md:p-7">
            <div className="flex flex-col justify-between gap-8">
              <span className="icon-bubble">
                <Languages size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                  {t("about.languagesLabel")}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">{t("about.langArabic")}</p>
                <p className="mt-1.5 text-sm font-medium text-ink">{t("about.langEnglish")}</p>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-8 sm:border-s sm:border-white/5 sm:ps-6">
              <span className="icon-bubble">
                <MapPin size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                  {t("about.locationLabel")}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">{profile.location}</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </Section>
  );
}
