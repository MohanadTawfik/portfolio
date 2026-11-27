import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowDown, Download } from "lucide-react";
import Button from "../ui/Button.jsx";
import { profile } from "../../data/profile.js";
import { useStagger, useStaggerItem, useFade, VIEWPORT } from "../../lib/motion.js";

/**
 * Hero (Phase 14/15): identity → role → value proposition → CTA ladder,
 * with a glass-framed portrait (monogram until a real photo is supplied).
 * Direction-neutral icons so the CTA row works in both LTR and RTL.
 */
export default function Hero() {
  const { t } = useTranslation();
  const parent = useStagger(0.09, 0.05);
  const item = useStaggerItem();
  const fade = useFade();
  const stats = Object.values(t("hero.stats", { returnObjects: true }) || {}).filter(
    (s) => s && s.value
  );

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="scroll-mt-28 pb-16 pt-32 md:pb-24 md:pt-40"
    >
      <div className="mx-auto w-full max-w-site px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <motion.div variants={parent} initial="hidden" animate="show">
            <motion.p variants={item} className="badge">
              <span aria-hidden="true" className="pulse-dot h-2 w-2 rounded-full bg-success" />
              {t("hero.badge")}
            </motion.p>

            <motion.h1
              variants={item}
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
              <Button variant="primary" href="#projects" icon={ArrowDown}>
                {t("hero.viewWork")}
              </Button>
              <Button variant="outline" href={profile.cvFile} download icon={Download}>
                {t("hero.downloadCV")}
              </Button>
              <Button variant="ghost" href="#contact">
                {t("hero.workTogether")}
              </Button>
            </motion.div>

            {/* Proof band — the owner's own published delivery metrics */}
            {stats.length ? (
              <motion.dl
                variants={item}
                className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-line bg-white/[0.03] p-4 backdrop-blur-sm"
                  >
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <span className="font-display text-2xl font-semibold text-ink">
                        {s.value}
                      </span>
                      <span className="mt-1 block text-xs leading-snug text-ink-3">
                        {s.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </motion.dl>
            ) : null}
          </motion.div>

          <motion.div
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="relative mx-auto w-full max-w-sm lg:max-w-md"
            aria-hidden={profile.photo ? undefined : true}
          >
            <div className="card card-glow rounded-3xl p-3 shadow-elevated">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-elevated">
                {profile.photo ? (
                  <img
                    src={profile.photo}
                    alt={t("hero.photoAlt")}
                    width="640"
                    height="640"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid-pattern relative flex h-full w-full items-center justify-center">
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(340px 340px at 50% 42%, rgba(139,92,246,0.16), transparent 70%)",
                      }}
                    />
                    <span className="relative font-display text-8xl font-bold text-ink/90 md:text-9xl">
                      {profile.initials}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <span aria-hidden="true" className="badge floaty absolute -top-4 start-6">
              {t("hero.float1")}
            </span>
            <span
              aria-hidden="true"
              className="badge floaty absolute -bottom-4 end-6"
              style={{ animationDelay: "1.4s" }}
            >
              {t("hero.float2")}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
