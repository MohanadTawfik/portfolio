import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Mail } from "lucide-react";
import { Github, Linkedin } from "../ui/BrandIcons.jsx";
import { Container } from "../layout/Section.jsx";
import IconButton from "../ui/IconButton.jsx";
import { profile } from "../../data/profile.js";
import { useFadeUp, VIEWPORT } from "../../lib/motion.js";

/** Compact credibility band (Phase 16): capability claims + live profiles. */
export default function TrustStrip() {
  const { t } = useTranslation();
  const variants = useFadeUp();
  const items = t("trust.items", { returnObjects: true });

  return (
    <motion.div variants={variants} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      <Container>
        <div className="flex flex-col gap-6 border-y border-white/5 py-7 md:flex-row md:items-center md:justify-between md:gap-10">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {(Array.isArray(items) ? items : []).map((label) => (
              <li key={label} className="flex items-center gap-3 text-sm font-medium text-ink-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent/80" />
                {label}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 md:flex-none">
            <span className="text-xs uppercase tracking-[0.16em] text-ink-3">
              {t("trust.connect")}
            </span>
            <IconButton icon={Github} href={profile.github} label="GitHub" />
            <IconButton icon={Linkedin} href={profile.linkedin} label="LinkedIn" />
            <IconButton icon={Mail} href={`mailto:${profile.email}`} label={t("contact.methods.email.title")} />
          </div>
        </div>
      </Container>
    </motion.div>
  );
}
