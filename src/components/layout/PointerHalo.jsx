import { useEffect, useRef } from "react";

/**
 * Pointer experience layer (brief §14): a single, very soft radial light that
 * follows the cursor — reads as ambient room lighting, never as a cursor.
 * Desktop + fine pointer only; disabled under prefers-reduced-motion.
 * One fixed element, transform-only updates via rAF — no React state, no
 * layout work, GPU-composited.
 */
export default function PointerHalo() {
  const ref = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (!window.matchMedia?.("(pointer: fine)").matches) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    if (window.innerWidth < 1024) return undefined;

    const el = ref.current;
    if (!el) return undefined;

    let frame = 0;
    let visible = false;

    const render = (e) => {
      frame = 0;
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      if (!visible) {
        visible = true;
        el.style.opacity = "1";
      }
    };

    const onMove = (e) => {
      if (!frame) frame = requestAnimationFrame(() => render(e));
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-halo pointer-events-none fixed left-0 top-0 z-[5] hidden opacity-0 transition-opacity duration-700 lg:block"
    />
  );
}
