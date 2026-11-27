import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Mail, MessageCircle, Send, ArrowUpRight, CircleAlert, Clock } from "lucide-react";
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
 * Contact (Phase 25). Conversion-focused: four direct channels on the left,
 * a simple validated form on the right.
 *
 * Security (Phase 36):
 * - Honeypot field ("company") silently absorbs bots — never rendered content.
 * - No secrets in the client: set a public form endpoint (Formspree/Netlify)
 *   in FORM_ENDPOINT below, or leave it empty to fall back to a prefilled
 *   mailto: draft. See docs/MAINTENANCE.md → "Contact form".
 */
const FORM_ENDPOINT = "";

export default function Contact() {
  const { t } = useTranslation();
  const parent = useStagger(0.1, 0.05);
  const item = useStaggerItem();
  const localTime = useLocalTime(profile.timezone);

  const [values, setValues] = useState({ name: "", email: "", message: "", company: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const whatsappHref = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappPrefill)}`;
  const linkedinHandle = profile.linkedin.split("/in/")[1] || "/in/your-username";
  const githubHandle = "@" + (profile.github.split("github.com/")[1] || "your-username");

  const methods = [
    { id: "whatsapp", icon: MessageCircle, href: whatsappHref, value: t("contact.methods.whatsapp.value") },
    { id: "email", icon: Mail, href: `mailto:${profile.email}`, value: profile.email },
    { id: "linkedin", icon: Linkedin, href: profile.linkedin, value: linkedinHandle },
    { id: "github", icon: Github, href: profile.github, value: githubHandle },
  ];

  const setField = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const validate = () => {
    const errs = {};
    if (!values.name.trim()) errs.name = t("contact.form.errors.name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      errs.email = t("contact.form.errors.email");
    if (values.message.trim().length < 10) errs.message = t("contact.form.errors.message");
    return errs;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    /* Honeypot: pretend success, send nothing. */
    if (values.company) {
      setStatus("success");
      return;
    }

    if (FORM_ENDPOINT) {
      setStatus("sending");
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: values.name, email: values.email, message: values.message }),
        });
        setStatus(res.ok ? "success" : "error");
      } catch {
        setStatus("error");
      }
      return;
    }

    /* No backend configured: hand off a prefilled draft to the mail client. */
    const subject = encodeURIComponent(`Portfolio contact — ${values.name}`);
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("success");
  };

  const fieldClass = (hasError) =>
    `w-full rounded-md border bg-white/[0.04] px-4 py-3.5 text-[15px] text-ink transition-colors duration-300 placeholder:text-ink-4 ${
      hasError ? "border-error/60" : "border-line focus:border-accent/60 focus:bg-white/[0.06]"
    }`;

  return (
    <Section id="contact" labelledBy="contact-title" pad="py-20 md:py-28">
      <motion.div
        variants={parent}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14"
      >
        <div className="min-w-0">
          <SectionHeader
            id="contact-title"
            eyebrow={t("contact.label")}
            title={t("contact.title")}
            subtitle={t("contact.text")}
          />

          {/* Primary conversion: WhatsApp */}
          <motion.div variants={item}>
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
                  className="flex-none text-accent-light rtl-flip"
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

        <motion.div variants={item} className="min-w-0">
          <GlassCard hover={false} className="h-full min-w-0 p-7 md:p-9">
            <h3 className="font-display text-2xl font-semibold text-ink">
              {t("contact.form.title")}
            </h3>

            <form onSubmit={onSubmit} noValidate aria-label={t("a11y.form")} className="mt-7 space-y-5">
              <div>
                <label htmlFor="cf-name" className="mb-2 block text-sm font-medium text-ink-2">
                  {t("contact.form.name")}
                </label>
                <input
                  id="cf-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder={t("contact.form.namePlaceholder")}
                  value={values.name}
                  onChange={setField("name")}
                  aria-invalid={errors.name ? "true" : undefined}
                  aria-describedby={errors.name ? "cf-name-err" : undefined}
                  className={fieldClass(errors.name)}
                />
                {errors.name ? (
                  <p id="cf-name-err" className="mt-2 flex items-center gap-1.5 text-xs text-error">
                    <CircleAlert size={13} aria-hidden="true" /> {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="cf-email" className="mb-2 block text-sm font-medium text-ink-2">
                  {t("contact.form.email")}
                </label>
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={t("contact.form.emailPlaceholder")}
                  value={values.email}
                  onChange={setField("email")}
                  aria-invalid={errors.email ? "true" : undefined}
                  aria-describedby={errors.email ? "cf-email-err" : undefined}
                  className={fieldClass(errors.email)}
                />
                {errors.email ? (
                  <p id="cf-email-err" className="mt-2 flex items-center gap-1.5 text-xs text-error">
                    <CircleAlert size={13} aria-hidden="true" /> {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="cf-message" className="mb-2 block text-sm font-medium text-ink-2">
                  {t("contact.form.message")}
                </label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={5}
                  placeholder={t("contact.form.messagePlaceholder")}
                  value={values.message}
                  onChange={setField("message")}
                  aria-invalid={errors.message ? "true" : undefined}
                  aria-describedby={errors.message ? "cf-message-err" : undefined}
                  className={`${fieldClass(errors.message)} resize-y`}
                />
                {errors.message ? (
                  <p id="cf-message-err" className="mt-2 flex items-center gap-1.5 text-xs text-error">
                    <CircleAlert size={13} aria-hidden="true" /> {errors.message}
                  </p>
                ) : null}
              </div>

              {/* Honeypot — hidden from humans and assistive tech */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="cf-company">Company</label>
                <input
                  id="cf-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.company}
                  onChange={setField("company")}
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn btn-primary justify-center disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send size={16} aria-hidden="true" className="rtl-flip" />
                  {status === "sending" ? "…" : t("contact.form.send")}
                </button>
                <p aria-live="polite" className="text-sm" role="status">
                  {status === "success" ? (
                    <span className="text-success">{t("contact.form.success")}</span>
                  ) : status === "error" ? (
                    <span className="text-error">{errors.email || t("contact.form.errors.email")}</span>
                  ) : null}
                </p>
              </div>
            </form>

            <p className="mt-7 border-t border-white/5 pt-5 text-xs leading-relaxed text-ink-3">
              {t("contact.form.mailtoNote")}
            </p>
          </GlassCard>
        </motion.div>
      </motion.div>
    </Section>
  );
}
