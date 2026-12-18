import { cn } from "@/lib/cn";

export type CompanionState = {
  /** 0–1. Number of rings grows as the person adds things they choose to keep. */
  growth: number;
  /** Accent points, one per confirmed quality. Purely decorative. */
  qualities: number;
};

/**
 * An abstract, procedurally drawn companion. It is built only from dots, lines
 * and circles. Its shape reflects what the person has chosen to add. It does
 * not show mood, health or progress scores, and it never shrinks from inactivity.
 */
export function Companion({
  state,
  size = 280,
  className,
  label = "Your companion",
}: {
  state: CompanionState;
  size?: number;
  className?: string;
  label?: string;
}) {
  const c = 100;
  const rings = Math.min(5, 2 + Math.floor(state.growth * 4));
  const points = Math.min(12, Math.max(3, state.qualities + 3));

  const ringRadii = Array.from({ length: rings }, (_, i) => 22 + i * (68 / rings));

  const nodes = Array.from({ length: points }, (_, i) => {
    const angle = (i / points) * Math.PI * 2 - Math.PI / 2;
    const r = ringRadii[i % ringRadii.length];
    return { x: c + Math.cos(angle) * r, y: c + Math.sin(angle) * r, i };
  });

  const edges = nodes.map((node, i) => {
    const next = nodes[(i + 2) % nodes.length];
    return { from: node, to: next, key: `${i}` };
  });

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={cn("max-w-full", className)}
    >
      <g className="companion-spin" aria-hidden="true">
        {ringRadii.map((r, i) => (
          <circle
            key={`ring-${i}`}
            cx={c}
            cy={c}
            r={r}
            fill="none"
            stroke="var(--color-muted)"
            strokeWidth={0.75}
            strokeDasharray={i % 2 === 0 ? undefined : "2 4"}
            opacity={0.9 - i * 0.12}
          />
        ))}
        {edges.map((edge) => (
          <line
            key={edge.key}
            x1={edge.from.x}
            y1={edge.from.y}
            x2={edge.to.x}
            y2={edge.to.y}
            stroke="var(--color-line)"
            strokeWidth={0.75}
          />
        ))}
      </g>

      <g className="companion-spin-reverse" aria-hidden="true">
        {nodes.map((node) => (
          <circle
            key={`node-${node.i}`}
            cx={node.x}
            cy={node.y}
            r={node.i % 3 === 0 ? 2.6 : 1.6}
            fill={node.i % 4 === 0 ? "var(--color-accent)" : "var(--color-primary)"}
          />
        ))}
      </g>

      <g className="companion-breathe" aria-hidden="true">
        <circle cx={c} cy={c} r={12} fill="var(--color-surface)" stroke="var(--color-primary)" strokeWidth={1} />
        <circle cx={c} cy={c} r={3.5} fill="var(--color-primary)" className="companion-flicker" />
      </g>
    </svg>
  );
}
