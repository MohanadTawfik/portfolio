import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Mail, MessageCircle, ArrowUpRight, Clock } from "lucide-react";
import { Github, Linkedin } from "../ui/BrandIcons.jsx";
import GlassCard from "../ui/GlassCard.jsx";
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
 * Contact — the emotional/visual ending of the page (§15). Large editorial
 * headline over a pooled blue atmosphere, one dominant WhatsApp conversion
 * card, then the remaining channels in priority order. Existing contact
 * information only.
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
    <Section id="contact" labelledBy="contact-title" pad="py-24 md:py-32" className="relative">
      {/* Pooled atmosphere — two blue light fields breathing behind the CTA */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="contact-halo left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2"
          style={{ background: "rgba(59, 130, 246, 0.07)" }}
        />
        <div
          className="contact-halo bottom-[-30%] start-[-8%] h-[360px] w-[360px]"
          style={{ background: "rgba(37, 99, 235, 0.05)", animationDelay: "-8s" }}
        />
      </div>

      <motion.div
        variants={parent}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="relative mx-auto max-w-3xl"
      >
        {/* Large editorial closing statement */}
        <div className="text-center min-w-0">
          <motion.p variants={item} className="eyebrow mx-auto">
            {t("contact.label")}
          </motion.p>
          <motion.h2
            variants={item}
            id="contact-title"
            className="mt-7 font-display text-4xl font-semibold leading-[1.08] tracking-display text-ink sm:text-5xl md:text-6xl"
          >
            {t("contact.title")}
          </motion.h2>
          <motion.p
            variants={item}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-2 md:text-lg"
          >
            {t("contact.text")}
          </motion.p>
        </div>

        {/* Primary conversion: WhatsApp (priority 1) */}
        <motion.div variants={item} className="mt-12">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="group block">
            <GlassCard className="flex items-center gap-5 border-accent/30 p-6 transition-colors duration-500 group-hover:border-accent/50 md:p-7">
              <span className="icon-bubble h-14 w-14 bg-accent-soft transition-transform duration-500 group-hover:scale-[1.06]">
                <MessageCircle size={24} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-semibold text-ink">
                  {t("contact.whatsappCta")}
                </span>
                <span className="mt-0.5 block text-sm text-ink-3">
                  {t("contact.whatsappSub")}
                </span>
              </span>
              <span className="btn-icon flex-none text-accent-light">
                <ArrowUpRight
                  aria-hidden="true"
                  size={21}
                  className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl-flip group-hover:rtl:-translate-x-0.5"
                />
              </span>
            </GlassCard>
          </a>
        </motion.div>

        {/* Remaining channels — email · LinkedIn · GitHub (§15 priority) */}
        <motion.ul variants={item} className="mt-4 grid gap-4 sm:grid-cols-3">
          {methods.map(({ id, icon: Icon, href, value }) => (
            <li key={id}>
              <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="group block h-full">
                <GlassCard variant="flat" className="flex h-full flex-col gap-3 p-5">
                  <span className="flex items-center justify-between">
                    <span className="icon-bubble h-11 w-11">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={16}
                      className="flex-none text-ink-3 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-light rtl-flip group-hover:rtl:-translate-x-0.5"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">
                      {t(`contact.methods.${id}.title`)}
                    </span>
                    <span className="mt-0.5 block break-words text-xs leading-snug text-ink-3">{value}</span>
                  </span>
                </GlassCard>
              </a>
            </li>
          ))}
        </motion.ul>

        {localTime ? (
          <motion.p
            variants={item}
            className="badge mt-8 mx-auto w-fit text-xs text-ink-3"
          >
            <Clock size={13} aria-hidden="true" />
            {t("contact.localTime")}: <span className="font-medium text-ink-2">{localTime}</span>
          </motion.p>
        ) : null}
      </motion.div>
    </Section>
  );
}
