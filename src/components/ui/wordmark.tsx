/** The Innie wordmark: a small dot-and-ring mark beside the name. */
export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6">
        <circle cx="12" cy="12" r="9" fill="none" strokeWidth="1" style={{ stroke: "var(--color-muted)" }} />
        <circle cx="12" cy="12" r="4.5" fill="none" strokeWidth="1.5" style={{ stroke: "var(--color-primary)" }} />
        <circle cx="12" cy="12" r="1.5" style={{ fill: "var(--color-primary)" }} />
      </svg>
      <span className="font-display text-lg font-semibold tracking-tight">Innie</span>
    </span>
  );
}
