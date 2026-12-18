import { cn } from "@/lib/cn";
import type { CompanionVariant } from "@/lib/demo/content";

const C = 100;

/** Small seeded random generator, so the same seed always draws the same shape. */
function rng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

type Rand = () => number;

function Orbit({ rand }: { rand: Rand }) {
  const radii = [30, 48, 66, 84];
  const nodes = Array.from({ length: 9 }, (_, i) => {
    const r = radii[i % radii.length];
    const angle = rand() * Math.PI * 2;
    return { i, x: C + Math.cos(angle) * r, y: C + Math.sin(angle) * r, big: rand() > 0.6 };
  });
  return (
    <>
      <g className="companion-spin" aria-hidden="true">
        {radii.map((r, i) => (
          <circle
            key={r}
            cx={C}
            cy={C}
            r={r}
            fill="none"
            strokeWidth={0.75}
            strokeDasharray={i % 2 ? "2 4" : undefined}
            opacity={0.9 - i * 0.12}
            style={{ stroke: "var(--color-muted)" }}
          />
        ))}
        {nodes.map((n) => {
          const next = nodes[(n.i + 3) % nodes.length];
          return (
            <line
              key={`l${n.i}`}
              x1={n.x}
              y1={n.y}
              x2={next.x}
              y2={next.y}
              strokeWidth={0.75}
              style={{ stroke: "var(--color-line)" }}
            />
          );
        })}
      </g>
      <g className="companion-spin-reverse" aria-hidden="true">
        {nodes.map((n) => (
          <circle
            key={`n${n.i}`}
            cx={n.x}
            cy={n.y}
            r={n.big ? 2.6 : 1.6}
            style={{ fill: n.i % 4 === 0 ? "var(--color-accent)" : "var(--color-primary)" }}
          />
        ))}
      </g>
    </>
  );
}

/** Closed, soft outline through points, using quadratic curves between midpoints. */
function smoothClosed(pts: number[][]) {
  const n = pts.length;
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(pts[n - 1], pts[0]);
  let d = `M ${start[0].toFixed(2)} ${start[1].toFixed(2)}`;
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const m = mid(p, pts[(i + 1) % n]);
    d += ` Q ${p[0].toFixed(2)} ${p[1].toFixed(2)} ${m[0].toFixed(2)} ${m[1].toFixed(2)}`;
  }
  return `${d} Z`;
}

function Contour({ rand }: { rand: Rand }) {
  const layers = [0, 1, 2, 3].map((k) => {
    const base = 22 + k * 15;
    const count = 8;
    const pts = Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2 + rand() * 0.3;
      const r = base + (rand() - 0.5) * 14;
      return [C + Math.cos(a) * r, C + Math.sin(a) * r];
    });
    return smoothClosed(pts);
  });
  return (
    <g className="companion-spin" aria-hidden="true">
      {layers.map((d, k) => (
        <path
          key={d}
          d={d}
          fill="none"
          strokeWidth={k === 0 ? 1 : 0.75}
          opacity={1 - k * 0.15}
          style={{ stroke: k % 2 ? "var(--color-muted)" : "var(--color-primary)" }}
        />
      ))}
    </g>
  );
}

function DotField({ rand }: { rand: Rand }) {
  const rings = [18, 34, 50, 66, 82];
  const dots = rings.flatMap((r, ri) => {
    const count = 8 + ri * 6;
    return Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2 + ri * 0.2;
      return {
        key: `${ri}-${i}`,
        x: C + Math.cos(a) * r,
        y: C + Math.sin(a) * r,
        s: 0.9 + rand() * 1.4,
        accent: rand() > 0.85,
      };
    });
  });
  return (
    <g className="companion-spin-reverse" aria-hidden="true">
      {dots.map((d) => (
        <circle
          key={d.key}
          cx={d.x}
          cy={d.y}
          r={d.s}
          opacity={0.85}
          style={{ fill: d.accent ? "var(--color-accent)" : "var(--color-primary)" }}
        />
      ))}
    </g>
  );
}

/**
 * The companion: an abstract SVG built only from circles, rings, outlines and
 * points. The variant is a cosmetic choice. Nothing in it shows mood, progress
 * or health, and nothing about it changes when the visitor is inactive.
 */
export function Companion({
  variant,
  seed = 1,
  size = 240,
  showCore = true,
  label,
  className,
}: {
  variant: CompanionVariant;
  seed?: number;
  size?: number;
  showCore?: boolean;
  label: string;
  className?: string;
}) {
  const rand = rng(seed * 97 + variant.length);
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={cn("h-auto max-w-full", className)}
    >
      {variant === "orbit" && <Orbit rand={rand} />}
      {variant === "contour" && <Contour rand={rand} />}
      {variant === "dots" && <DotField rand={rand} />}
      {showCore && (
        <g className="companion-breathe" aria-hidden="true">
          <circle cx={C} cy={C} r={10} strokeWidth={1} style={{ fill: "var(--color-surface)", stroke: "var(--color-primary)" }} />
          <circle cx={C} cy={C} r={3} style={{ fill: "var(--color-primary)" }} />
        </g>
      )}
    </svg>
  );
}
