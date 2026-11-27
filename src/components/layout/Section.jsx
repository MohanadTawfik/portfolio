export function Container({ className = "", children }) {
  return (
    <div className={`mx-auto w-full max-w-site px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

/**
 * Semantic section landmark. `pad` is overridable so the hero can opt out of
 * the default vertical rhythm without important-flag hacks.
 */
export function Section({ id, labelledBy, pad = "py-20 md:py-28", className = "", children }) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`scroll-mt-28 ${pad} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
