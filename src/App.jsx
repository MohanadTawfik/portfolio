import { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import { useTranslation } from "react-i18next";
import Backdrop from "./components/layout/Backdrop.jsx";
import PointerHalo from "./components/layout/PointerHalo.jsx";
import ScrollProgress from "./components/layout/ScrollProgress.jsx";
import Navbar from "./components/navigation/Navbar.jsx";
import CommandPalette from "./components/command/CommandPalette.jsx";
import Hero from "./components/hero/Hero.jsx";
import TrustStrip from "./components/hero/TrustStrip.jsx";
import About from "./components/about/About.jsx";
import Expertise from "./components/expertise/Expertise.jsx";
import Projects from "./components/projects/Projects.jsx";
import Github from "./components/github/Github.jsx";
import Experience from "./components/experience/Experience.jsx";
import Credentials from "./components/certifications/Credentials.jsx";
import Contact from "./components/contact/Contact.jsx";
import Footer from "./components/footer/Footer.jsx";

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
        <About />
        <Expertise />
        <Projects />
        <Github />
        <Experience />
        <Credentials />
        <Contact />
      </main>

      <Footer />

      {/* ⌘K command menu — global, keyboard-first */}
      <CommandPalette open={cmdOpen} onToggle={toggleCommands} onClose={() => setCmdOpen(false)} />
    </MotionConfig>
  );
}
