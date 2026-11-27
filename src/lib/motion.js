import { useReducedMotion } from "framer-motion";

/**
 * Motion system (Phase 12): fast, elegant, purposeful.
 * Every variant collapses to a no-op when the user prefers reduced motion,
 * so content is never delayed or moved for motion-sensitive users.
 */
export const EASE = [0.22, 1, 0.36, 1];

export const VIEWPORT = { once: true, margin: "-80px 0px" };

const staticVariants = {
  hidden: { opacity: 1 },
  show: { opacity: 1 },
};

function makeVariants(builder) {
  return function useVariants() {
    const reduced = useReducedMotion();
    return reduced ? staticVariants : builder();
  };
}

/** Fade + slide up — the default section entrance. */
export const useFadeUp = makeVariants(() => ({
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
}));

/** Softer fade for ambient elements (backdrop pieces, images). */
export const useFade = makeVariants(() => ({
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.1, ease: "easeOut" } },
}));

/** Parent that staggers its motion children. */
export const useStagger = (staggerChildren = 0.08, delayChildren = 0.1) => {
  const reduced = useReducedMotion();
  return reduced
    ? staticVariants
    : {
        hidden: {},
        show: { transition: { staggerChildren, delayChildren } },
      };
};

/** Child of a stagger parent. */
export const useStaggerItem = makeVariants(() => ({
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
}));
