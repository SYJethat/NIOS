import type { NextConfig } from "next";

const BACKEND_URL =
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "http://localhost:4100";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${BACKEND_URL}/api/:path*`,
      },
      {
        source: "/uploads/:path*",
        destination: `${BACKEND_URL}/api/uploads/:path*`,
      },
      {
        source: "/images/:path*",
        destination: `${BACKEND_URL}/api/uploads/:path*`,
      },
      {
        source: "/documents/:path*",
        destination: `${BACKEND_URL}/api/uploads/documents/:path*`,
      },
    ];
  },
};

export default nextConfig;
