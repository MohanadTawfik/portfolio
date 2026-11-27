import { useCallback, useRef } from "react";

/**
 * Base surface with three levels (brief §9): `glass` (default — key surfaces:
 * navbar, featured card, contact CTA), `flat` (solid dark — most cards),
 * and plain outline via the chip/badge atoms. `glow` adds the cursor-following
 * accent illumination.
 */
export default function GlassCard({
  as: Tag = "div",
  variant = "glass",
  glow = true,
  hover = true,
  className = "",
  children,
  ...rest
}) {
  const ref = useRef(null);

  const onMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, []);

  const surface = variant === "flat" ? "card-flat" : "glass";

  return (
    <Tag
      ref={ref}
      onMouseMove={glow ? onMouseMove : undefined}
      className={`card ${surface} ${hover ? "card-hover" : ""} ${glow ? "card-glow" : ""} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
