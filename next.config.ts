import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder portrait photos (swap for real /public assets later).
    remotePatterns: [{ protocol: "https", hostname: "randomuser.me" }],
  },
};

export default nextConfig;
