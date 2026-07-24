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
    background_color: "#3d1f5c",
    theme_color: "#5b2d8e",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
