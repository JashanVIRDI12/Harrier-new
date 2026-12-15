import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  // Static HTML/CSS/JS for cPanel (Apache) hosting — no Node server required.
  output: "export",
  // Emit /about/index.html so Apache directory indexes work cleanly.
  trailingSlash: true,
  images: {
    // next/image optimizer requires a Node server; serve pre-compressed assets as-is.
    unoptimized: true,
  },
  // Smaller production JS by dropping browser source maps from the export.
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
