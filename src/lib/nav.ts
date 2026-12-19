import type { LucideIcon } from "lucide-react";
import { Archive, Compass, House, Map } from "lucide-react";

export type NavItem = {
  href: string;
  /** Plain, everyday words. The label is always visible next to its icon. */
  label: string;
  icon: LucideIcon;
  /** Routes that count as being inside this tab. */
  matches: (pathname: string) => boolean;
};

const under = (prefix: string) => (pathname: string) => pathname === prefix || pathname.startsWith(`${prefix}/`);

/**
 * Four tabs, in the order people use them: home first, then the places to
 * go, then personal history last. Labels are plain nouns, and each one is
 * always visible, following the bottom-tab pattern in Balance.
 */
export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: House, matches: (p) => p === "/" || p.startsWith("/companion") },
  { href: "/explore", label: "Explore", icon: Compass, matches: under("/explore") },
  { href: "/atlas", label: "Atlas", icon: Map, matches: under("/atlas") },
  { href: "/archive", label: "Archive", icon: Archive, matches: under("/archive") },
];
