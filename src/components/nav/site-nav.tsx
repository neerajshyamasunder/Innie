"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/nav";
import { cn } from "@/lib/cn";

/**
 * Bottom tab bar on small screens, top bar on wider screens.
 * Both render the same list so the structure stays identical across sizes.
 */
export function SiteNav() {
  const pathname = usePathname();

  // The sign-in screen stands alone, without app navigation.
  if (pathname.startsWith("/login") || pathname.startsWith("/auth")) return null;

  return (
    <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas/95 backdrop-blur sm:sticky sm:top-0 sm:border-b sm:border-t-0">
      <ul className="mx-auto grid max-w-3xl grid-cols-4 sm:flex sm:items-center sm:justify-between sm:px-6">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href} className="contents sm:block">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center gap-1 px-2 py-3 text-xs font-medium transition-colors sm:flex-row sm:gap-2 sm:px-3 sm:py-4",
                  active ? "text-primary" : "text-ink-soft hover:text-ink",
                )}
              >
                <Icon aria-hidden="true" className="size-5" strokeWidth={1.5} />
                <span>{label}</span>
                {active && <span className="sr-only">(current page)</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
