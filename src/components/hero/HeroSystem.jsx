/**
 * Hero signature element (§7) — an abstract "engineering system" surrounding
 * the spatial portrait: five capability nodes (API · AI · NLP · Automation ·
 * ERP) wired by slow-drifting dashed circuits. Pure CSS + SVG, transform- and
 * stroke-only animation, no WebGL, no listeners. Hidden on mobile (§15) where
 * the portrait stands alone; static under prefers-reduced-motion. Fully
 * decorative (aria-hidden).
 */
const NODES = [
  { label: "API", x: 6, y: 20, primary: true },
  { label: "AI", x: 70, y: 7, primary: true },
  { label: "NLP", x: 90, y: 34 },
  { label: "Automation", x: 4, y: 55 },
  { label: "ERP", x: 12, y: 88 },
];

const EDGES = [
  "M 6 20 Q 36 0 70 7",
  "M 70 7 Q 92 12 93 34",
  "M 93 34 Q 60 28 6 20",
  "M 12 88 Q 2 54 6 20",
  "M 3 55 Q 4 72 12 88",
];

export default function HeroSystem() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-6 hidden md:block"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
      >
        {EDGES.map((d) => (
          <path key={d} d={d} pathLength="100" vectorEffect="non-scaling-stroke" className="sys-line" />
        ))}
      </svg>
      {NODES.map((node, i) => (
        <span
          key={node.label}
          className="sys-node"
          data-primary={node.primary || undefined}
          style={{ left: `${node.x}%`, top: `${node.y}%`, "--si": i }}
        >
          {node.label}
        </span>
      ))}
    </div>
  );
}
