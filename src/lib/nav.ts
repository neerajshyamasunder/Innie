import type { LucideIcon } from "lucide-react";
import { Archive, Compass, Layers, UserRound } from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

/** The four core destinations, in the order they appear in navigation. */
export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Self", description: "Home and companion", icon: UserRound },
  { href: "/explore", label: "Explore", description: "Interactive exercises", icon: Compass },
  { href: "/atlas", label: "Atlas", description: "Confirmed patterns", icon: Layers },
  { href: "/archive", label: "Archive", description: "Journal and reflections", icon: Archive },
];
