/** The Innie wordmark. A small dot-and-ring mark next to the name. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6">
        <circle cx="12" cy="12" r="9" fill="none" stroke="var(--color-muted)" strokeWidth="1" />
        <circle cx="12" cy="12" r="4.5" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="1.5" fill="var(--color-primary)" />
      </svg>
      <span className="font-display text-lg font-semibold tracking-tight">Innie</span>
    </span>
  );
}
