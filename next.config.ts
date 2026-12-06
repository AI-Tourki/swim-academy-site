import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Browsers ask for /favicon.ico on their own. Without this it falls through to
  // the /[lang] route as lang="favicon.ico" and 404s. Serve the SVG icon instead.
  // (A plain array = afterFiles rewrites, which run before dynamic routes.)
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon.svg" }];
  },
  partialPrefetching: true,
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
