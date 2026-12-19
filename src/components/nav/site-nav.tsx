"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/nav";
import { cn } from "@/lib/cn";

/**
 * Primary navigation, modelled on the bottom tab bar in Balance:
 * - Phones: a fixed bottom bar, four equal tabs, each with an icon and a
 *   visible label. The active tab has a filled icon pill and a label in the
 *   primary colour. aria-current gives the same state to screen readers.
 * - Wider screens: the same four labelled tabs in a top bar, with an
 *   underline for the active tab.
 */
export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas/95 backdrop-blur sm:sticky sm:top-0 sm:bottom-auto sm:border-b sm:border-t-0"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="mx-auto grid max-w-3xl grid-cols-4 sm:flex sm:items-stretch sm:justify-center sm:gap-2 sm:px-6">
        {NAV_ITEMS.map(({ href, label, icon: Icon, matches }) => {
          const active = matches(pathname);
          return (
            <li key={href} className="flex">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex w-full flex-col items-center justify-center gap-1 rounded-xs py-2 text-xs font-medium transition-colors duration-200 sm:min-h-14 sm:flex-row sm:gap-2 sm:border-b-2 sm:px-5 sm:py-3",
                  active ? "text-primary sm:border-primary" : "text-ink-soft hover:text-ink sm:border-transparent",
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-14 items-center justify-center rounded-full transition-colors duration-200 sm:h-auto sm:w-auto sm:bg-transparent",
                    active ? "bg-primary-soft" : "bg-transparent",
                  )}
                >
                  <Icon aria-hidden="true" className="size-5" strokeWidth={active ? 2 : 1.5} />
                </span>
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
