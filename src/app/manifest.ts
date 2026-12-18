import type { MetadataRoute } from "next";

// Groundwork for an installable PWA. A service worker (offline support) is a
// later step; this file is what lets browsers offer "Add to home screen".
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Innie",
    short_name: "Innie",
    description: "A personal interface for self-discovery.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F8F5",
    theme_color: "#F7F8F5",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
