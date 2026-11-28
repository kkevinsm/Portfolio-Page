import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  devIndicators: false,
  images: {
    remotePatterns: [],
    unoptimized: true,
  },
};

export default nextConfig;
