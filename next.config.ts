import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes plain files to the "out" folder,
 * which Jenkins uploads to the web server (no `next start` needed).
 */
const nextConfig: NextConfig = {
  output: "export",
  // The image resizer (/_next/image) is a server feature; images are served as committed.
  images: { unoptimized: true },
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
