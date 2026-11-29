import { motion } from "framer-motion";

import { EASE, VIEWPORT } from "../../lib/motion.js";

/**
 * Abstract, decorative project artwork (Phase 22) — CSS-only "browser
 * mockups" standing in for real screenshots. When real project images exist,
 * replace <ProjectVisual/> in the card with an <img> (lazy-loaded, alt text,
 * width/height set). aria-hidden: purely illustrative.
 *
 * Entrance: a restrained clip-path reveal mask (brief §4). Hover: scale 1.04.
 */
export default function ProjectVisual({ variant = "dashboard", fill = false }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ clipPath: "inset(5% 5% 5% 5% round 14px)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 12px)", opacity: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.8, ease: EASE }}
      whileHover={{ scale: 1.04 }}
      className={`relative flex w-full flex-col overflow-hidden rounded-xl border border-line bg-base-2 ${fill ? "h-full " : ""}`}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 border-b border-line bg-white/[0.03] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ms-3 min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap rounded-full bg-white/[0.06] px-3 py-1 text-[10px] text-ink-4">
          product · web app
        </span>
      </div>

      <div className={`relative ${fill ? "flex-1" : "aspect-[16/10]"} p-4 md:p-5`}>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(320px 180px at 30% 0%, rgba(59,130,246,0.10), transparent 70%)",
          }}
        />
        {variant === "mobile" ? <MobileArt /> : variant === "terminal" ? <TerminalArt /> : <DashboardArt />}
      </div>
    </motion.div>
  );
}

function DashboardArt() {
  return (
    <div className="relative grid h-full grid-cols-[0.9fr_2fr] gap-3">
      <div className="flex flex-col gap-2.5 rounded-lg border border-line bg-white/[0.03] p-3">
        {[78, 62, 70, 55, 64].map((w, i) => (
          <div key={i} className="h-2.5 rounded-full bg-white/10" style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-line bg-white/[0.04] p-3">
            <div className="h-2 w-1/2 rounded-full bg-accent/70" />
            <div className="mt-2.5 h-4 w-3/4 rounded bg-white/10" />
          </div>
          <div className="rounded-lg border border-line bg-white/[0.04] p-3">
            <div className="h-2 w-2/5 rounded-full bg-white/15" />
            <div className="mt-2.5 h-4 w-2/3 rounded bg-white/10" />
          </div>
        </div>
        <div className="flex flex-1 items-end gap-2 rounded-lg border border-line bg-white/[0.03] p-3">
          {[35, 55, 42, 70, 58, 80, 64, 90].map((h, i) => (
            <div
              key={i}
              className={`flex-1 rounded-t ${i === 5 ? "bg-accent/60" : "bg-white/10"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileArt() {
  return (
    <div className="relative flex h-full items-center justify-center">
      <div className="w-36 rounded-2xl border border-line bg-elevated p-3 md:w-40">
        <div className="mx-auto h-1.5 w-10 rounded-full bg-white/15" />
        <div className="mt-3 h-16 rounded-lg border border-line bg-white/[0.05]" />
        <div className="mt-3 space-y-2">
          <div className="h-2.5 w-full rounded-full bg-white/10" />
          <div className="h-2.5 w-3/4 rounded-full bg-white/10" />
          <div className="h-2.5 w-5/6 rounded-full bg-accent/60" />
          <div className="h-2.5 w-2/3 rounded-full bg-white/10" />
        </div>
        <div className="mt-3 h-7 rounded-full bg-accent/70" />
      </div>
    </div>
  );
}

function TerminalArt() {
  return (
    <div className="relative h-full rounded-lg border border-line bg-white/[0.02] p-4">
      <div className="space-y-2.5">
        <div className="flex gap-2">
          <div className="h-2.5 w-14 rounded-full bg-accent/60" />
          <div className="h-2.5 w-24 rounded-full bg-white/10" />
        </div>
        {[92, 78, 85, 60, 88, 46].map((w, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-white/15" />
            <div className="h-2.5 rounded-full bg-white/10" style={{ width: `${w}%` }} />
          </div>
        ))}
        <div className="flex items-center gap-2 pt-1">
          <div className="h-2.5 w-10 rounded-full bg-accent/60" />
          <div className="h-3 w-2 rounded-sm bg-accent/70" />
        </div>
      </div>
    </div>
  );
}
