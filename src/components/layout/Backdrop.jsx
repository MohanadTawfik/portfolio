/**
 * Fixed atmospheric layer: large, low-opacity violet light diffusion that
 * reads as light leaking into a dark environment — never as decoration.
 * Layered radial fields + two slow auroras + film grain + vignette.
 * Pure CSS, no WebGL; decorative and hidden from assistive tech.
 */
export default function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-base"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1300px 760px at 88% -12%, rgba(139,92,246,0.075), transparent 62%)," +
            "radial-gradient(1000px 700px at -14% 24%, rgba(139,92,246,0.05), transparent 58%)," +
            "radial-gradient(1200px 800px at 110% 72%, rgba(139,92,246,0.045), transparent 60%)," +
            "linear-gradient(180deg, #060606 0%, #070707 50%, #050505 100%)",
        }}
      />
      <div
        className="aurora -left-32 -top-40 h-[520px] w-[520px]"
        style={{ background: "rgba(139,92,246,0.075)" }}
      />
      <div
        className="aurora -right-48 top-[56%] h-[600px] w-[600px]"
        style={{ background: "rgba(139,92,246,0.055)", animationDuration: "52s" }}
      />
      <div className="noise absolute inset-0 opacity-[0.05]" />
      <div
        className="absolute inset-x-0 bottom-0 h-72"
        style={{ background: "linear-gradient(180deg, transparent, rgba(5,5,5,0.9))" }}
      />
    </div>
  );
}
