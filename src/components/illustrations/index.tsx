import { cn } from "@/lib/cn";

/**
 * Original line illustrations in the companion's language: thin strokes, dots,
 * rings and arcs, drawn only in the brief's palette. They are decorative, so
 * every one is hidden from assistive technology. They are static, so reduced
 * motion changes nothing about them. None shows a score, a meter or a face.
 */

const stroke = { fill: "none", strokeWidth: 1.25, strokeLinecap: "round" as const };
const ink = (token: string) => ({ stroke: `var(--color-${token})` });
const solid = (token: string) => ({ fill: `var(--color-${token})` });

function Frame({ className, viewBox = "0 0 120 120", children }: { className?: string; viewBox?: string; children: React.ReactNode }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox={viewBox} className={cn("h-auto shrink-0", className)}>
      {children}
    </svg>
  );
}

/* ---------- Intent glyphs ---------- */

/** Something happened: a moment, with a path that leads to it. */
function Happened({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <path d="M22 78 Q60 18 98 62" style={ink("muted")} {...stroke} strokeDasharray="2 4" />
      <circle cx="22" cy="78" r="3.5" style={solid("primary")} />
      <circle cx="98" cy="62" r="9" style={ink("primary")} strokeWidth={1.75} fill="none" />
      <line x1="30" y1="96" x2="90" y2="96" style={ink("line")} {...stroke} />
    </Frame>
  );
}

/** I'm feeling something: two overlapping layers, with a dot at the join. */
function Feeling({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <circle cx="48" cy="62" r="30" style={ink("muted")} {...stroke} />
      <circle cx="74" cy="56" r="24" style={ink("primary")} {...stroke} strokeWidth={1.75} />
      <circle cx="60" cy="60" r="2.5" style={solid("primary")} />
    </Frame>
  );
}

/** I want to understand myself: rings with a single line leading inward. */
function Understand({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <circle cx="60" cy="60" r="12" style={ink("primary")} {...stroke} strokeWidth={1.75} />
      <circle cx="60" cy="60" r="26" style={ink("muted")} {...stroke} />
      <circle cx="60" cy="60" r="42" style={ink("line")} {...stroke} />
      <line x1="60" y1="60" x2="92" y2="32" style={ink("primary")} {...stroke} />
      <circle cx="92" cy="32" r="3" style={solid("accent")} />
    </Frame>
  );
}

/** I don't really know: an open circle, with one point just outside it. */
function Unsure({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <circle cx="58" cy="62" r="36" style={ink("primary")} {...stroke} strokeDasharray="3 6" />
      <circle cx="58" cy="62" r="3" style={solid("primary")} />
      <circle cx="94" cy="30" r="4" style={solid("accent")} />
    </Frame>
  );
}

export type IntentGlyphId = "happened" | "feeling" | "understand" | "unsure";

export function IntentGlyph({ id, className }: { id: IntentGlyphId; className?: string }) {
  if (id === "happened") return <Happened className={className} />;
  if (id === "feeling") return <Feeling className={className} />;
  if (id === "understand") return <Understand className={className} />;
  return <Unsure className={className} />;
}

/* ---------- Exercise glyphs ---------- */

/** Visual association: layered, uneven outlines around one point. */
function AssociationGlyph({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <path d="M60 14 C88 18 104 42 100 66 C96 92 74 106 52 100 C28 94 14 72 20 48 C24 28 40 12 60 14 Z" style={ink("muted")} {...stroke} />
      <path d="M60 30 C78 34 86 52 82 68 C78 86 64 92 50 86 C36 80 32 64 38 50 C42 40 50 28 60 30 Z" style={ink("primary")} {...stroke} strokeWidth={1.75} />
      <circle cx="60" cy="60" r="2.5" style={solid("primary")} />
    </Frame>
  );
}

/** Emotional sorting: a field of points, with a small group drawn apart. */
function SortingGlyph({ className }: { className?: string }) {
  const cols = [18, 42, 66, 90];
  const rows = [22, 46, 70, 94];
  const grouped = new Set(["42-46", "66-46", "66-70"]);
  return (
    <Frame className={className}>
      {rows.flatMap((y) =>
        cols.map((x) => {
          const key = `${x}-${y}`;
          return grouped.has(key) ? (
            <circle key={key} cx={x} cy={y} r="5" style={ink("primary")} {...stroke} strokeWidth={1.2} />
          ) : (
            <circle key={key} cx={x} cy={y} r="1.6" style={solid("muted")} />
          );
        }),
      )}
    </Frame>
  );
}

/** Guided reflection: two views that meet at one point. */
function ReflectionGlyph({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <path d="M16 96 Q40 40 60 60" style={ink("muted")} {...stroke} />
      <path d="M104 24 Q80 80 60 60" style={ink("primary")} {...stroke} strokeWidth={1.75} />
      <circle cx="60" cy="60" r="4" style={solid("accent")} />
      <line x1="16" y1="96" x2="104" y2="24" style={ink("line")} {...stroke} strokeDasharray="1 5" />
    </Frame>
  );
}

export function ExerciseGlyph({ id, className }: { id: "association" | "sorting" | "reflection"; className?: string }) {
  if (id === "association") return <AssociationGlyph className={className} />;
  if (id === "sorting") return <SortingGlyph className={className} />;
  return <ReflectionGlyph className={className} />;
}

/* ---------- Wide and empty-state pieces ---------- */

/** A quiet horizon for the top of Home and the support page. */
export function HorizonBand({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 600 120" preserveAspectRatio="xMidYMid slice" className={cn("h-24 w-full", className)}>
      {[90, 150, 210, 270].map((r, i) => (
        <circle key={r} cx="300" cy="200" r={r} style={ink(i % 2 ? "line" : "muted")} {...stroke} />
      ))}
      <line x1="0" y1="110" x2="600" y2="110" style={ink("line")} {...stroke} />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={440 + (i % 6) * 14} cy={30 + Math.floor(i / 6) * 14} r="1.5" style={solid("muted")} />
      ))}
      <circle cx="300" cy="110" r="3" style={solid("primary")} />
    </svg>
  );
}

/** Empty Atlas: a small network with one node still waiting. */
export function NetworkEmpty({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <circle cx="60" cy="60" r="8" style={ink("primary")} {...stroke} strokeWidth={1.75} />
      <circle cx="60" cy="60" r="2" style={solid("primary")} />
      <line x1="60" y1="60" x2="22" y2="30" style={ink("line")} {...stroke} />
      <line x1="60" y1="60" x2="98" y2="32" style={ink("line")} {...stroke} />
      <circle cx="22" cy="30" r="5" style={ink("muted")} {...stroke} />
      <circle cx="98" cy="32" r="5" style={ink("muted")} {...stroke} />
      <circle cx="60" cy="100" r="6" style={ink("muted")} {...stroke} strokeDasharray="2 3" />
    </Frame>
  );
}

/** Empty Archive: an open page-like frame, with nothing written yet. */
export function ArchiveEmpty({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <rect x="28" y="22" width="64" height="80" rx="4" style={ink("muted")} {...stroke} />
      <line x1="40" y1="44" x2="80" y2="44" style={ink("line")} {...stroke} />
      <line x1="40" y1="58" x2="72" y2="58" style={ink("line")} {...stroke} />
      <circle cx="82" cy="84" r="8" style={ink("primary")} {...stroke} strokeWidth={1.75} />
    </Frame>
  );
}

/** Close: rings that rest, with the outermost left open. */
export function CloseGlyph({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <circle cx="60" cy="60" r="14" style={ink("primary")} {...stroke} strokeWidth={1.75} />
      <circle cx="60" cy="60" r="30" style={ink("muted")} {...stroke} />
      <circle cx="60" cy="60" r="48" style={ink("line")} {...stroke} strokeDasharray="120 40" transform="rotate(-90 60 60)" />
      <circle cx="60" cy="60" r="2.5" style={solid("primary")} />
    </Frame>
  );
}
