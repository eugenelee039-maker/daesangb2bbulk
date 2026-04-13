import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "daesangdives.com"
      },
      {
        protocol: "https",
        hostname: "en.daesangdives.com"
      }
    ]
  }
};

export default nextConfig;
