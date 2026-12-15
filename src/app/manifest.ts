import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Harrier Transport",
    short_name: "Harrier",
    description:
      "Canadian freight and logistics delivering reliable, coast-to-coast transport solutions.",
    start_url: "/",
    display: "standalone",
    background_color: "#f9f5ff",
    theme_color: "#5b2d8e",
    icons: [
      {
        src: "/icon.png?v=2",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png?v=2",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icon-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
