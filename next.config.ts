import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // These pages refresh daily, so the server needs the files they are built from.
  outputFileTracingIncludes: {
    "/work/**": ["./content/**", "./public/work/**/*.webp"],
    "/work": ["./content/**", "./public/work/**/*.webp"],
  },
  outputFileTracingExcludes: { "/**": ["./public/**/*.mp4"] },
  images: {
    remotePatterns: [
      {
        hostname: "avatars.githubusercontent.com",
      },
      {
        hostname: "coin-images.coingecko.com",
      },
      {
        hostname: "picsum.photos",
      },
    ],
  },
};

export default nextConfig;
