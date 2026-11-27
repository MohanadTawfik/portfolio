const VARIANTS = {
  primary: "btn btn-primary",
  outline: "btn btn-outline",
  ghost: "btn btn-ghost",
};

/** Polymorphic button/link with the shared shape language (Phase 10). */
export default function Button({
  variant = "outline",
  icon: Icon,
  href,
  className = "",
  children,
  ...rest
}) {
  const cls = `${VARIANTS[variant] || VARIANTS.outline} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {Icon ? <Icon size={17} aria-hidden="true" /> : null}
        {children}
      </a>
    );
  }

  return (
    <button className={cls} {...rest}>
      {Icon ? <Icon size={17} aria-hidden="true" /> : null}
      {children}
    </button>
  );
}
