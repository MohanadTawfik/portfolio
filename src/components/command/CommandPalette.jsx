import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Briefcase, Download, Home, Languages, LayoutGrid, Mail, Search, User, Cpu } from "lucide-react";
import { Github } from "../ui/BrandIcons.jsx";
import { changeLanguage } from "../../i18n/index.js";
import { profile } from "../../data/profile.js";
import { navSections } from "../../data/sections.js";
import { useDialogA11y } from "../../lib/useDialogA11y.js";
import { EASE } from "../../lib/motion.js";

/* Per-section icons + search keywords — ids come from the central
   navSections registry so the palette can never drift from the navbar. */
const SECTION_ICONS = {
  home: Home,
  about: User,
  expertise: Cpu,
  projects: LayoutGrid,
  github: Github,
  experience: Briefcase,
  contact: Mail,
};
const SECTION_KEYWORDS = {
  home: "home start top",
  about: "about bio education",
  expertise: "skills stack tech",
  projects: "projects work portfolio",
  github: "github repos code",
  experience: "experience jobs timeline",
  contact: "contact email whatsapp hire",
};

/**
 * Command palette — ⌘K / Ctrl+K opens a searchable, fully keyboard-driven
 * menu for navigation, CV download and language switching. Escape closes,
 * ↑/↓ move, ↵ runs. Focus is trapped while open; scroll position is
 * untouched (body scroll locks without scrolling).
 */
export default function CommandPalette({ open, onToggle, onClose }) {
  const { t, i18n } = useTranslation();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const panelRef = useRef(null);
  const listRef = useRef(null);
  useDialogA11y(panelRef, open, onClose);

  /* Global hotkey — mounted once, always listening */
  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onToggle();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onToggle]);

  /* Fresh state on every open */
  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
    }
  }, [open]);

  const commands = useMemo(() => {
    const goTo = (id) => {
      onClose();
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (!el) return;
        el.scrollIntoView();
        el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
      });
    };
    const downloadCV = () => {
      onClose();
      const a = document.createElement("a");
      a.href = profile.cvFile;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
    };
    const list = navSections.map(({ id, key }) => ({
      id,
      icon: SECTION_ICONS[id] || Search,
      label: t(key),
      keywords: SECTION_KEYWORDS[id] || id,
      run: () => goTo(id),
    }));
    list.push({
      id: "cv",
      icon: Download,
      label: t("hero.downloadCV"),
      keywords: "cv resume download career",
      run: downloadCV,
    });
    list.push({
      id: "lang",
      icon: Languages,
      label: t("commands.switchLang"),
      hint: i18n.language === "ar" ? "EN" : "عربي",
      keywords: "language عربي english rtl translate",
      run: () => {
        changeLanguage(i18n.language === "ar" ? "en" : "ar");
        onClose();
      },
    });
    return list;
  }, [t, i18n.language, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const safeIndex = Math.min(index, Math.max(filtered.length - 1, 0));

  /* Keep the active option in view while arrowing */
  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [safeIndex]);

  const runCommand = (command) => {
    if (!command) return;
    command.run();
  };

  const onInputKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIndex((i) => Math.min(safeIndex + 1, filtered.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setIndex((i) => Math.max(safeIndex - 1, 0));
    } else if (event.key === "Home") {
      event.preventDefault();
      setIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setIndex(filtered.length - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      runCommand(filtered[safeIndex]);
    }
  };

  const kbd = "cmd-kbd";

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-base/80 px-4 pt-[12vh] backdrop-blur-md sm:pt-[16vh]"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE }}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={t("commands.title")}
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.26, ease: EASE }}
            className="card card-flat w-full max-w-xl overflow-hidden !rounded-3xl shadow-elevated"
          >
            {/* Search field */}
            <div className="flex items-center gap-3 border-b border-line px-5 py-1">
              <Search size={17} aria-hidden="true" className="flex-none text-ink-3" />
              <input
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setIndex(0);
                }}
                onKeyDown={onInputKeyDown}
                placeholder={t("commands.placeholder")}
                aria-label={t("commands.placeholder")}
                role="combobox"
                aria-expanded="true"
                aria-controls="cmd-list"
                aria-activedescendant={filtered[safeIndex] ? `cmd-opt-${filtered[safeIndex].id}` : undefined}
                autoComplete="off"
                spellCheck="false"
                className="h-13 w-full bg-transparent py-4 text-[15px] text-ink placeholder:text-ink-4 focus:outline-none"
              />
              <span aria-hidden="true" className={`${kbd} flex-none`}>
                esc
              </span>
            </div>

            {/* Commands */}
            <div
              ref={listRef}
              id="cmd-list"
              role="listbox"
              aria-label={t("commands.title")}
              className="max-h-[320px] overflow-y-auto p-2"
            >
              {filtered.length ? (
                filtered.map((command, i) => {
                  const Icon = command.icon;
                  const activeItem = i === safeIndex;
                  return (
                    <button
                      key={command.id}
                      id={`cmd-opt-${command.id}`}
                      type="button"
                      role="option"
                      aria-selected={activeItem}
                      onClick={() => runCommand(command)}
                      onMouseMove={() => setIndex(i)}
                      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-start text-sm transition-colors duration-200 ${
                        activeItem
                          ? "bg-accent-soft text-ink shadow-[inset_0_0_0_1px_rgba(59,130,246,0.28)]"
                          : "text-ink-2"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 flex-none items-center justify-center rounded-lg border ${
                          activeItem
                            ? "border-accent/35 text-accent-light"
                            : "border-line text-ink-3"
                        }`}
                      >
                        <Icon size={15} />
                      </span>
                      <span className="min-w-0 flex-1 truncate font-medium">{command.label}</span>
                      {command.hint ? (
                        <span aria-hidden="true" className={`${kbd} flex-none`}>
                          {command.hint}
                        </span>
                      ) : null}
                    </button>
                  );
                })
              ) : (
                <p className="px-4 py-8 text-center text-sm text-ink-3">{t("commands.empty")}</p>
              )}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-line px-5 py-3 text-[11px] text-ink-4">
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className={kbd}>↑↓</span>
                {t("commands.navigate")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className={kbd}>↵</span>
                {t("commands.select")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className={kbd}>esc</span>
                {t("commands.dismiss")}
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
