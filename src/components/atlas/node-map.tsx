import type { AtlasTheme } from "@/lib/demo/store";

/**
 * A simple node map: the visitor at the centre, each theme on a ring.
 * It is decorative. The list beside it holds the same items in text.
 */
export function NodeMap({ themes }: { themes: AtlasTheme[] }) {
  const C = 120;
  const R = 90;
  const nodes = themes.map((t, i) => {
    const angle = (i / Math.max(themes.length, 1)) * Math.PI * 2 - Math.PI / 2;
    return { id: t.id, x: C + Math.cos(angle) * R, y: C + Math.sin(angle) * R, n: i + 1 };
  });

  return (
    <svg viewBox="0 0 240 240" className="mx-auto h-auto w-full max-w-xs" aria-hidden="true">
      <circle cx={C} cy={C} r={R} fill="none" strokeWidth={0.75} strokeDasharray="2 4" style={{ stroke: "var(--color-muted)" }} />
      {nodes.map((node) => (
        <line key={`l-${node.id}`} x1={C} y1={C} x2={node.x} y2={node.y} strokeWidth={0.75} style={{ stroke: "var(--color-muted)" }} />
      ))}
      <circle cx={C} cy={C} r={9} style={{ fill: "var(--color-surface)", stroke: "var(--color-primary)" }} strokeWidth={1} />
      <circle cx={C} cy={C} r={3} style={{ fill: "var(--color-primary)" }} />
      {nodes.map((node) => (
        <g key={`n-${node.id}`}>
          <circle cx={node.x} cy={node.y} r={13} style={{ fill: "var(--color-canvas)", stroke: "var(--color-primary)" }} strokeWidth={1} />
          <text x={node.x} y={node.y + 4} textAnchor="middle" fontSize="11" style={{ fill: "var(--color-ink)", fontFamily: "var(--font-mono)" }}>
            {node.n}
          </text>
        </g>
      ))}
    </svg>
  );
}
