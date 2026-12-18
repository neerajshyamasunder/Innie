import Link from "next/link";
import { DEMO_NOTE } from "@/lib/demo/content";
import { Wordmark } from "@/components/ui/wordmark";

/** Top bar on every screen. Says plainly that this is a prototype with sample content. */
export function DemoBanner() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 sm:px-6">
        <Link href="/" aria-label="Innie, go to Self" className="rounded-xs">
          <Wordmark />
        </Link>
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-ink-soft">
          Portfolio prototype
        </p>
        <p className="w-full text-xs leading-relaxed text-ink-soft sm:w-auto">
          {DEMO_NOTE}{" "}
          <Link href="/support" className="font-medium text-primary underline-offset-4 hover:underline">
            Support
          </Link>
        </p>
      </div>
    </header>
  );
}
