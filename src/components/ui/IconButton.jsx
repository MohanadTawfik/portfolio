/** Circular glass icon link — used for socials in the trust strip and footer. */
export default function IconButton({ icon: Icon, href, label, className = "", ...rest }) {
  const external = href?.startsWith("http");

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/[0.04] text-ink-2 transition-colors duration-300 hover:border-white/25 hover:text-ink ${className}`}
      {...rest}
    >
      <Icon size={17} aria-hidden="true" />
    </a>
  );
}
