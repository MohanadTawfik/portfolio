import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/**
 * Thin scroll progress indicator (brief §15): 2px accent gradient pinned to
 * the viewport top. Scroll-linked transform only — native scrolling stays
 * untouched. Hidden entirely for reduced-motion users.
 */
export default function ScrollProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.4,
  });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="scroll-progress fixed inset-x-0 top-0 z-[60] origin-left rtl:origin-right"
    />
  );
}
