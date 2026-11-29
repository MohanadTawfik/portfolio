import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { Github, Linkedin } from "../ui/BrandIcons.jsx";
import { profile } from "../../data/profile.js";
import LanguageSwitch from "./LanguageSwitch.jsx";
import Button from "../ui/Button.jsx";
import { EASE } from "../../lib/motion.js";

const NAV_ITEMS = [
  { id: "home", key: "nav.home" },
  { id: "about", key: "nav.about" },
  { id: "expertise", key: "nav.expertise" },
  { id: "projects", key: "nav.projects" },
  { id: "github", key: "nav.github" },
  { id: "experience", key: "nav.experience" },
  { id: "contact", key: "nav.contact" },
];

export default function Navbar({ onOpenCommands }) {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const overlayRef = useRef(null);

  /* Glass intensifies once the page scrolls (Phase 37) */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll spy: highlight the section around the viewport middle */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* Mobile menu: scroll lock, Escape, focus return */
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    overlayRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      menuBtnRef.current?.focus();
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className={`nav-shell flex w-full max-w-site items-center justify-between gap-3 ps-4 pe-3 ${scrolled ? "is-scrolled compact" : ""}`}>
        <a href="#home" className="flex items-center gap-3" aria-label={`${profile.name} — ${t("nav.home")}`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-gradient-to-b from-accent-soft to-transparent font-display text-xs font-bold text-accent-light">
            {profile.initials}
          </span>
          <span className="hidden text-sm font-semibold text-ink md:block">
            {profile.brand}
          </span>
        </a>

        <nav aria-label={t("nav.ariaLabel")} className="hidden items-center lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${active === item.id ? "is-active" : ""}`}
              aria-current={active === item.id ? "true" : undefined}
            >
              {active === item.id ? (
                <motion.span
                  layoutId="nav-pill"
                  aria-hidden="true"
                  className="seg-indicator"
                  transition={{ type: "spring", stiffness: 420, damping: 38 }}
                />
              ) : null}
              <span className="relative z-10">{t(item.key)}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCommands}
            aria-label={t("commands.open")}
            aria-keyshortcuts="Control+K Meta+K"
            className="hidden h-9 items-center gap-2 rounded-full border border-line bg-white/[0.04] px-3 text-xs font-medium text-ink-3 transition-colors hover:border-white/25 hover:text-ink md:inline-flex"
          >
            <Search size={13} aria-hidden="true" />
            <span aria-hidden="true" className="cmd-kbd">⌘K</span>
          </button>
          <LanguageSwitch />
          <Button
            variant="primary"
            href="#contact"
            icon={null}
            magnetic
            className="hidden !px-5 !py-2.5 text-sm md:inline-flex"
          >
            {t("nav.hireMe")}
          </Button>
          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("common.closeMenu") : t("common.openMenu")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/[0.04] text-ink transition-colors hover:border-white/25 lg:hidden"
          >
            {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={overlayRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.ariaLabel")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-base/90 backdrop-blur-2xl lg:hidden"
            style={{ outline: "none" }}
          >
            <nav aria-label={t("nav.ariaLabel")} className="flex h-full flex-col px-8 pb-10 pt-24">
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.4, ease: EASE }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className={`block rounded-xl px-4 py-4 font-display text-3xl font-semibold tracking-display transition-colors ${
                        active === item.id ? "bg-accent/10 text-ink" : "text-ink-2 hover:text-ink"
                      }`}
                    >
                      {t(item.key)}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-4 pt-8">
                <LanguageSwitch />
                <Button
                  variant="primary"
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="!px-5 !py-2.5 text-sm"
                >
                  {t("nav.hireMe")}
                </Button>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/[0.04] text-ink-2">
                  <Github size={17} aria-hidden="true" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/[0.04] text-ink-2">
                  <Linkedin size={17} aria-hidden="true" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
