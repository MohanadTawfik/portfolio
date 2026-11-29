import { motion } from "framer-motion";
import { useMagnetic } from "../../lib/motion.js";

const VARIANTS = {
  primary: "btn btn-primary",
  outline: "btn btn-outline",
  ghost: "btn btn-ghost",
};

/**
 * Polymorphic button/link with the shared shape language (Phase 10).
 * `magnetic` adds a subtle pointer-pull on fine-pointer devices (brief §13);
 * `iconClass` selects the icon's hover drift direction.
 */
export default function Button({
  variant = "outline",
  icon: Icon,
  iconClass = "",
  magnetic = false,
  href,
  className = "",
  children,
  ...rest
}) {
  const cls = `${VARIANTS[variant] || VARIANTS.outline} ${className}`;
  const magnet = useMagnetic(3);
  const motionProps = magnetic ? magnet : {};
  const icon = Icon ? (
    <span className={`btn-icon ${iconClass}`} aria-hidden="true">
      <Icon size={17} />
    </span>
  ) : null;

  if (href) {
    const external = rest.target === "_blank";
    return (
      <motion.a
        href={href}
        className={cls}
        {...rest}
        {...motionProps}
        whileTap={{ scale: 0.985 }}
        rel={external ? "noopener noreferrer" : rest.rel}
      >
        {icon}
        <span className="btn-label">{children}</span>
      </motion.a>
    );
  }

  return (
    <motion.button className={cls} {...rest} {...motionProps} whileTap={{ scale: 0.985 }}>
      {icon}
      <span className="btn-label">{children}</span>
    </motion.button>
  );
}
