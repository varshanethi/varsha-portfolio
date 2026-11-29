import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build to plain HTML/CSS/JS in `out/` so Cloudflare serves it as static
  // assets: no server code runs, so there is nothing to crash at runtime.
  output: "export",
  images: {
    // The Next.js image optimizer needs a server; serve the files as-is.
    unoptimized: true,
  },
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
