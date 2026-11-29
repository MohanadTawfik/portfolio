import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { GraduationCap, Award, Trophy, ShieldCheck } from "lucide-react";
import GlassCard from "../ui/GlassCard.jsx";
import SectionHeader from "../ui/SectionHeader.jsx";
import { Section } from "../layout/Section.jsx";
import { credentials } from "../../data/certifications.js";
import { useStagger, useStaggerItem, VIEWPORT } from "../../lib/motion.js";

/**
 * Credentials — education + certifications as quiet glass cards. Real entries
 * from the live portfolio: degree, national hackathon award, ERP trainings,
 * accounting and ICDL certifications. Each card is labelled by its data
 * `kind` (degree / award / certification) so a training never reads as a
 * degree. Verification buttons appear only when a real public link exists.
 */
export default function Credentials() {
  const { t } = useTranslation();
  const parent = useStagger(0.1, 0.05);
  const item = useStaggerItem();

  const verifyButton = (link) =>
    link ? (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-accent-light transition-colors hover:text-ink"
      >
        <ShieldCheck size={14} aria-hidden="true" />
        {t("credentials.verify")}
      </a>
    ) : null;

  return (
    <Section id="credentials" labelledBy="credentials-title" pad="py-20 md:py-28">
      <SectionHeader
        id="credentials-title"
        eyebrow={t("credentials.label")}
        title={t("credentials.title")}
      />

      <motion.div
        variants={parent}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="mt-14 grid gap-6 md:grid-cols-3"
      >
        {credentials.education.map((entry) => {
          const copy = t(`credentials.items.${entry.id}`, { returnObjects: true });
          return (
            <motion.div key={entry.id} variants={item} className="md:col-span-3">
              <GlassCard className="flex h-full flex-col gap-5 p-7 md:flex-row md:items-center md:p-8">
                <span className="icon-bubble">
                  <GraduationCap size={20} aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                    {t("credentials.education")}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                    {copy?.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-3">{copy?.org}</p>
                  <p className="mt-1 font-mono text-xs font-medium tracking-wide text-accent-light">
                    {copy?.date}
                  </p>
                  {copy?.detail ? (
                    <p className="mt-1 text-sm text-ink-3">{copy.detail}</p>
                  ) : null}
                </div>
                {verifyButton(entry.verify)}
              </GlassCard>
            </motion.div>
          );
        })}

        {credentials.certifications.map((entry) => {
          const copy = t(`credentials.items.${entry.id}`, { returnObjects: true });
          /* The award is an achievement, not a training certificate — the
             label and icon come from the data `kind`. */
          const isAward = entry.kind === "award";
          const LabelIcon = isAward ? Trophy : Award;
          return (
            <motion.div key={entry.id} variants={item}>
              <GlassCard
                variant="flat"
                className={`flex h-full flex-col p-7 ${isAward ? "border-accent/25" : ""}`}
              >
                <span className="icon-bubble">
                  <LabelIcon size={20} aria-hidden="true" />
                </span>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                  {t(`credentials.${isAward ? "award" : "certifications"}`)}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-ink">
                  {copy?.name}
                </h3>
                <p className="mt-1.5 text-sm text-ink-3">{copy?.org}</p>
                <p className="mt-1 font-mono text-xs font-medium tracking-wide text-ink-3">
                  {copy?.date}
                </p>
                {verifyButton(entry.verify)}
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
