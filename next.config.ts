import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "files.agrotalenthub.com",
        pathname: "/**",
      },
    ],
  },
  // Reduce webpack worker usage to avoid EPERM on kill (Windows)
  experimental: {
    webpackMemoryOptimizations: true,
  },
};

export default nextConfig;
