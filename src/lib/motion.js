import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Motion system (Phase 12 + advanced upgrade): fast, elegant, purposeful.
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

/** Cinematic entrance for the hero headline: blur resolves into focus. */
export const useBlurReveal = makeVariants(() => ({
  hidden: { opacity: 0, y: 18, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE },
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

/**
 * True only when the device has a fine pointer AND the user allows motion.
 * All pointer-driven depth (tilt, magnetic, halo) gates on this once.
 */
export function usePointerFine() {
  const reduced = useReducedMotion();
  const [fine, setFine] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  return Boolean(fine && !reduced);
}

/**
 * Subtle 3D tilt for spatial surfaces (hero portrait, featured visual).
 * rotateX/rotateY stay within ±`max` degrees, spring-smoothed, and reset on
 * leave. Returns props to spread on the perspective wrapper; children read
 * `mv` (the -0.5..0.5 pointer position) for layered parallax depth.
 */
export function useTilt(max = 3.5) {
  const enabled = usePointerFine();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), {
    stiffness: 180,
    damping: 22,
    mass: 0.6,
  });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), {
    stiffness: 180,
    damping: 22,
    mass: 0.6,
  });

  const onMouseMove = useCallback(
    (e) => {
      if (!enabled) return;
      const r = e.currentTarget.getBoundingClientRect();
      px.set((e.clientX - r.left) / r.width - 0.5);
      py.set((e.clientY - r.top) / r.height - 0.5);
    },
    [enabled, px, py]
  );

  const onMouseLeave = useCallback(() => {
    px.set(0);
    py.set(0);
  }, [px, py]);

  const style = enabled
    ? { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }
    : undefined;

  return { enabled, style, onMouseMove, onMouseLeave, px, py, rx, ry };
}

/**
 * Magnetic pull for primary CTAs: the element drifts up to ~3px toward the
 * pointer and springs back on leave. Never active on touch/reduced motion.
 */
export function useMagnetic(strength = 3) {
  const enabled = usePointerFine();
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 20 });

  const onMouseMove = useCallback(
    (e) => {
      if (!enabled) return;
      const r = e.currentTarget.getBoundingClientRect();
      x.set(((e.clientX - r.left) / r.width - 0.5) * strength * 2);
      y.set(((e.clientY - r.top) / r.height - 0.5) * strength * 2);
    },
    [enabled, strength, x, y]
  );

  const onMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return enabled ? { style: { x, y }, onMouseMove, onMouseLeave } : {};
}
