import { useTranslation } from "react-i18next";
import { ArrowUp, Mail, MessageCircle } from "lucide-react";
import { Github, Linkedin } from "../ui/BrandIcons.jsx";
import { Container } from "../layout/Section.jsx";
import IconButton from "../ui/IconButton.jsx";
import LanguageSwitch from "../navigation/LanguageSwitch.jsx";
import { profile } from "../../data/profile.js";

const NAV_LINKS = [
  ["#home", "nav.home"],
  ["#about", "nav.about"],
  ["#expertise", "nav.expertise"],
  ["#projects", "nav.projects"],
  ["#github", "nav.github"],
  ["#experience", "nav.experience"],
  ["#contact", "nav.contact"],
];

/** Minimal premium footer (Phase 26): identity, navigation, connect, language. */
export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5">
      <Container className="py-12 md:py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-gradient-to-b from-accent-soft to-transparent font-display text-sm font-bold text-accent-light">
                {profile.initials}
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{profile.name}</p>
                <p className="text-xs text-ink-3">{t("footer.role")}</p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-3">
              {t("footer.tagline")}
            </p>
            {/* Live status micro-component — quiet, factual, from profile data */}
            <p className="mt-4 inline-flex items-center gap-2.5 text-[11px] font-medium tracking-wide text-ink-3">
              <span aria-hidden="true" className="pulse-dot h-1.5 w-1.5 flex-none rounded-full bg-success" />
              {t("footer.status")}
            </p>
          </div>

          <nav aria-label={t("footer.nav")}>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              {t("footer.nav")}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV_LINKS.map(([href, key]) => (
                <li key={href}>
                  <a href={href} className="text-sm text-ink-2 transition-colors hover:text-ink">
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              {t("footer.connect")}
            </h2>
            <div className="mt-4 flex items-center gap-2.5">
              <IconButton icon={Github} href={profile.github} label="GitHub" />
              <IconButton icon={Linkedin} href={profile.linkedin} label="LinkedIn" />
              <IconButton icon={Mail} href={`mailto:${profile.email}`} label="Email" />
              <IconButton icon={MessageCircle} href={`https://wa.me/${profile.whatsapp}`} label="WhatsApp" />
            </div>
            <div className="mt-5 flex">
              <LanguageSwitch />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-ink-3">
          <p>
            © {year} {profile.name}. {t("footer.rights")}
          </p>
          <p className="order-3 sm:order-2">{t("footer.built")}</p>
          <a href="#home" className="top-link order-2 inline-flex items-center gap-1.5 font-medium text-ink-2 transition-colors hover:text-ink sm:order-3">
            {t("common.backToTop")}
            <span className="btn-icon btn-icon-up">
              <ArrowUp size={13} aria-hidden="true" />
            </span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
