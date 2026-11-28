import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Mail, MessageCircle, ArrowUpRight, Clock } from "lucide-react";
import { Github, Linkedin } from "../ui/BrandIcons.jsx";
import GlassCard from "../ui/GlassCard.jsx";
import SectionHeader from "../ui/SectionHeader.jsx";
import { Section } from "../layout/Section.jsx";
import { profile } from "../../data/profile.js";
import { useStagger, useStaggerItem, VIEWPORT } from "../../lib/motion.js";

/** Formats the current wall-clock time in the owner's timezone (Asia/Aden). */
function useLocalTime(timezone) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
    }).format(now);
  } catch {
    return null;
  }
}

/**
 * Contact. Displays direct communication channels and the owner's local time.
 */

export default function Contact() {
  const { t, i18n } = useTranslation();
  const parent = useStagger(0.1, 0.05);
  const item = useStaggerItem();
  const localTime = useLocalTime(profile.timezone);

  const whatsappPrefill =
    i18n.resolvedLanguage?.startsWith("ar") || i18n.language?.startsWith("ar")
      ? profile.whatsappPrefillAr
      : profile.whatsappPrefill;
  const whatsappHref = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(whatsappPrefill)}`;
  const linkedinHandle = profile.linkedin.split("/in/")[1] || "/in/your-username";
  const githubHandle = "@" + (profile.github.split("github.com/")[1] || "your-username");

  const methods = [
    { id: "email", icon: Mail, href: `mailto:${profile.email}`, value: profile.email },
    { id: "linkedin", icon: Linkedin, href: profile.linkedin, value: linkedinHandle },
    { id: "github", icon: Github, href: profile.github, value: githubHandle },
  ];

  return (
    <Section id="contact" labelledBy="contact-title" pad="py-20 md:py-28">
      <motion.div
        variants={parent}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="mx-auto max-w-2xl"
      >
        <div className="min-w-0">
          <SectionHeader
            id="contact-title"
            eyebrow={t("contact.label")}
            title={t("contact.title")}
            subtitle={t("contact.text")}
          />

          {/* Primary conversion: WhatsApp */}
          <motion.div variants={item} className="mt-4 space-y-4 ">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="group block">
              <GlassCard className="flex items-center gap-5 border-accent/25 p-6 transition-colors duration-300 group-hover:border-accent/45">
                <span className="icon-bubble bg-accent-soft">
                  <MessageCircle size={22} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-semibold text-ink">
                    {t("contact.whatsappCta")}
                  </span>
                  <span className="mt-0.5 block text-sm text-ink-3">
                    {t("contact.whatsappSub")}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={19}
                  className="flex-none text-accent-light rtl-flip  "
                />
              </GlassCard>
            </a>
          </motion.div>

          <motion.ul variants={item} className="mt-4 space-y-4">
            {methods.map(({ id, icon: Icon, href, value }) => (
              <li key={id}>
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="group block">
                  <GlassCard variant="flat" className="flex items-center gap-4 p-5">
                    <span className="icon-bubble">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-ink">
                        {t(`contact.methods.${id}.title`)}
                      </span>
                      <span className="block break-words text-sm leading-snug text-ink-3">{value}</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={17}
                      className="flex-none text-ink-3 transition-colors duration-300 group-hover:text-accent-light rtl-flip"
                    />
                  </GlassCard>
                </a>
              </li>
            ))}
          </motion.ul>

          {localTime ? (
            <motion.p
              variants={item}
              className="mt-6 flex items-center gap-2 text-xs text-ink-3"
            >
              <Clock size={13} aria-hidden="true" />
              {t("contact.localTime")}: <span className="font-medium text-ink-2">{localTime}</span>
            </motion.p>
          ) : null}
        </div>
      </motion.div>
    </Section>
  );
}
