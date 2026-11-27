import { motion } from "framer-motion";
import { useFadeUp, VIEWPORT } from "../../lib/motion.js";

/** Editorial section opener: eyebrow chip → display title → optional lede. */
export default function SectionHeader({ eyebrow, title, subtitle, id }) {
  const variants = useFadeUp();

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      className="max-w-2xl"
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2
        id={id}
        className="mt-6 font-display text-4xl font-semibold tracking-display text-ink md:text-5xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-5 text-base leading-relaxed text-ink-2 md:text-lg">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
