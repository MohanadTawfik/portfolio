import { motion, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowDown, Download } from "lucide-react";
import Button from "../ui/Button.jsx";
import HeroSystem from "./HeroSystem.jsx";
import { profile } from "../../data/profile.js";
import { coreStack } from "../../data/skills.js";
import {
  useStagger,
  useStaggerItem,
  useFade,
  useBlurReveal,
  useTilt,
  VIEWPORT,
} from "../../lib/motion.js";

/**
 * Hero (Phase 14/15 + spatial upgrade): identity → role → value proposition →
 * CTA ladder, with a pointer-aware spatial portrait composition — glass
 * frame, layered depth objects, ambient blue light and floating capability
 * labels. Tilt stays within ±3.5° and is disabled for touch and reduced
 * motion. Direction-neutral icons so the CTA row works in both LTR and RTL.
 */
export default function Hero() {
  const { t } = useTranslation();
  const parent = useStagger(0.09, 0.05);
  const item = useStaggerItem();
  const fade = useFade();
  const title = useBlurReveal();

  /* Spatial portrait: pointer-tracked tilt + per-layer parallax depth */
  const tilt = useTilt(3.5);
  const ringX = useTransform(tilt.px, [-0.5, 0.5], [8, -8]);
  const ringY = useTransform(tilt.py, [-0.5, 0.5], [6, -6]);
  const orbX = useTransform(tilt.px, [-0.5, 0.5], [-14, 14]);
  const orbY = useTransform(tilt.py, [-0.5, 0.5], [-10, 10]);
  const labelX = useTransform(tilt.px, [-0.5, 0.5], [-5, 5]);
  const labelY = useTransform(tilt.py, [-0.5, 0.5], [-4, 4]);

  const stats = Object.values(t("hero.stats", { returnObjects: true }) || {}).filter(
    (s) => s && s.value
  );

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative scroll-mt-28 pb-16 pt-32 md:pb-24 md:pt-40"
    >
      {/* Hero-scoped atmosphere: masked grid + one drifting light beam (§2).
          Extremely slow, transform-only, never distracting. */}
      <div aria-hidden="true" className="hero-grid" />
      <div
        aria-hidden="true"
        className="hero-beam left-[8%] top-[-12%] hidden h-[380px] w-[560px] lg:block"
        style={{ background: "rgba(37, 99, 235, 0.07)" }}
      />

      <div className="relative mx-auto w-full max-w-site px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <motion.div variants={parent} initial="hidden" animate="show">
            <motion.p variants={item} className="badge">
              <span aria-hidden="true" className="pulse-dot h-2 w-2 rounded-full bg-success" />
              {t("hero.badge")}
            </motion.p>

            <motion.h1
              variants={title}
              id="hero-title"
              className="mt-7 font-display text-5xl font-semibold leading-[1.05] tracking-display text-ink sm:text-6xl md:text-7xl xl:text-[5.25rem]"
            >
              {t("hero.name") || profile.name}
            </motion.h1>

            <motion.p variants={item} className="mt-5 text-xl font-medium text-ink-2 md:text-2xl">
              {t("hero.role")}
            </motion.p>

            <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-ink-2 md:text-lg">
              {t("hero.valueProp")}
            </motion.p>

            <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3.5">
              <Button
                variant="primary"
                href="#projects"
                icon={ArrowDown}
                iconClass="btn-icon-y"
                magnetic
              >
                {t("hero.viewWork")}
              </Button>
              <Button variant="outline" href={profile.cvFile} download icon={Download}>
                {t("hero.downloadCV")}
              </Button>
              <Button variant="ghost" href="#contact">
                {t("hero.workTogether")}
              </Button>
            </motion.div>

            {/* Core stack — quiet, scannable technology proof drawn straight
                from the Skills data (verbatim members, nothing invented). */}
            <motion.div variants={item} className="mt-9">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-4">
                {t("hero.coreStackLabel")}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label={t("hero.coreStackLabel")}>
                {coreStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-white/[0.07] bg-white/[0.02] px-3 py-1.5 font-mono text-[12px] leading-none text-ink-2 transition-colors duration-300 hover:border-accent/40 hover:text-ink"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Proof band — varied hierarchy: the lead metric is glass-framed
                and accent-lit, the rest stay quiet flat surfaces (§3) */}
            {stats.length ? (
              <motion.dl
                variants={item}
                className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {stats.map((s, i) => {
                  const lead = i === 0;
                  return (
                    <div
                      key={s.label}
                      className={`metric-card p-4 md:p-5 ${
                        lead
                          ? "metric-hero"
                          : "border border-line bg-white/[0.03]"
                      }`}
                    >
                      <dt className="sr-only">{s.label}</dt>
                      <dd>
                        <span
                          className={`font-display font-semibold ${
                            lead
                              ? "text-3xl text-accent-light md:text-4xl"
                              : "text-2xl text-ink"
                          }`}
                        >
                          {s.value}
                        </span>
                        <span
                          className={`mt-1.5 block text-xs leading-snug ${
                            lead ? "text-ink-2" : "text-ink-3"
                          }`}
                        >
                          {s.label}
                        </span>
                      </dd>
                    </div>
                  );
                })}
              </motion.dl>
            ) : null}
          </motion.div>

          {/* Spatial portrait composition — depth without gimmicks */}
          <motion.div
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="relative mx-auto w-full max-w-sm lg:max-w-md"
            aria-hidden={profile.photo ? undefined : true}
          >
            {/* Signature "engineering system" circuit behind the portrait */}
            <HeroSystem />

            {/* Ambient blue light pooled behind the card */}
            <div
              aria-hidden="true"
              className="hero-halo -inset-8"
              style={{ background: "rgba(59, 130, 246, 0.10)" }}
            />

            {/* Layered background objects — gentle counter-parallax */}
            <motion.div
              aria-hidden="true"
              style={tilt.enabled ? { x: ringX, y: ringY } : undefined}
              className="depth-ring -end-6 -top-7 hidden h-28 w-28 sm:block"
            />
            <motion.div
              aria-hidden="true"
              style={tilt.enabled ? { x: orbX, y: orbY } : undefined}
              className="depth-orb -bottom-7 -start-4 hidden h-16 w-16 sm:block"
            />

            <motion.div
              {...tilt}
              className={`perspective ${tilt.enabled ? "depth-layer" : ""}`}
            >
              <div
                className="card card-glow rounded-3xl p-3 shadow-elevated"
                style={tilt.enabled ? { transform: "translateZ(0)" } : undefined}
              >
                <div
                  className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-elevated"
                  style={tilt.enabled ? { transform: "translateZ(18px)" } : undefined}
                >
                  {profile.photo ? (
                    <img
                      src={profile.photo}
                      alt={t("hero.photoAlt")}
                      width="640"
                      height="640"
                      fetchpriority="high"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="grid-pattern relative flex h-full w-full items-center justify-center">
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "radial-gradient(340px 340px at 50% 42%, rgba(59,130,246,0.10), transparent 70%)",
                        }}
                      />
                      <span className="relative font-display text-8xl font-bold text-ink/90 md:text-9xl">
                        {profile.initials}
                      </span>
                    </div>
                  )}
                  {/* Glass sheen over the portrait */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(160deg, rgba(255,255,255,0.07), transparent 32%, transparent 72%, rgba(59,130,246,0.06))",
                    }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Floating capability labels — deepest parallax layer */}
            <motion.span
              aria-hidden="true"
              style={tilt.enabled ? { x: labelX, y: labelY, translateZ: 40 } : undefined}
              className="badge absolute -top-4 start-6"
            >
              {t("hero.float1")}
            </motion.span>
            <motion.span
              aria-hidden="true"
              style={
                tilt.enabled
                  ? { x: labelX, y: labelY, translateZ: 40, animationDelay: "1.4s" }
                  : { animationDelay: "1.4s" }
              }
              className="badge absolute -bottom-4 end-6"
            >
              {t("hero.float2")}
            </motion.span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
