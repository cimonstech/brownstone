import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
    ],
  },
  // Skip ESLint during build to avoid worker/kill issues on Windows; run `npm run lint` separately
  eslint: { ignoreDuringBuilds: true },
  // Reduce webpack worker usage to avoid EPERM on kill (Windows)
  experimental: {
    webpackMemoryOptimizations: true,
  },
};

export default nextConfig;
