import { lazy, Suspense, useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import { useTranslation } from "react-i18next";
import Backdrop from "./components/layout/Backdrop.jsx";
import PointerHalo from "./components/layout/PointerHalo.jsx";
import ScrollProgress from "./components/layout/ScrollProgress.jsx";
import Navbar from "./components/navigation/Navbar.jsx";
import CommandPalette from "./components/command/CommandPalette.jsx";
import Hero from "./components/hero/Hero.jsx";
import TrustStrip from "./components/hero/TrustStrip.jsx";

/* Below-the-fold sections are code-split (Phase 4 performance): the hero
   paints from the initial chunk, everything deeper streams in immediately
   after without changing the UI. CommandPalette stays in the initial chunk
   because it owns the global ⌘K listener and must be mounted from t=0. */
const About = lazy(() => import("./components/about/About.jsx"));
const Expertise = lazy(() => import("./components/expertise/Expertise.jsx"));
const Projects = lazy(() => import("./components/projects/Projects.jsx"));
const Github = lazy(() => import("./components/github/Github.jsx"));
const Experience = lazy(() => import("./components/experience/Experience.jsx"));
const Credentials = lazy(() => import("./components/certifications/Credentials.jsx"));
const Contact = lazy(() => import("./components/contact/Contact.jsx"));
const Footer = lazy(() => import("./components/footer/Footer.jsx"));

export default function App() {
  const { t } = useTranslation();
  const [cmdOpen, setCmdOpen] = useState(false);
  const toggleCommands = useCallback(() => setCmdOpen((v) => !v), []);

  return (
    <MotionConfig reducedMotion="user">
      <Backdrop />
      <PointerHalo />
      <ScrollProgress />
      <a href="#main" className="skip-link">
        {t("common.skip")}
      </a>
      <Navbar onOpenCommands={() => setCmdOpen(true)} />

      <main id="main">
        <Hero />
        <TrustStrip />
        <Suspense fallback={null}>
          <About />
          <Expertise />
          <Projects />
          <Github />
          <Experience />
          <Credentials />
          <Contact />
          {/* <Footer /> */}
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      {/* ⌘K command menu — global, keyboard-first */}
      <CommandPalette open={cmdOpen} onToggle={toggleCommands} onClose={() => setCmdOpen(false)} />
    </MotionConfig>
  );
}
