import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export so the current (fully static) site can deploy to
  // Cloudflare Pages. When server-side Supabase features are added,
  // revisit this with a Cloudflare adapter for Next.js.
  output: "export",
  images: {
    unoptimized: true,
  },
  // Not used by this app, and incompatible with static export.
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
