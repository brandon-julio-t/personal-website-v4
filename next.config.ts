import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // These pages refresh on the server, so it needs the files they are built from.
  outputFileTracingIncludes: {
    "/": ["./content/**", "./public/work/**/*.webp"],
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
