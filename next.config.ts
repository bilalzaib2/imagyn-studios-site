import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Images served from Sanity's CDN when CONTENT_SOURCE=sanity (development only for now).
  images: { remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }] },
  // Explicit root: this directory has its own git repo, but a stray
  // unrelated .git at the home directory above it confuses Turbopack's
  // workspace-root inference (see docs/DECISION-LOG D-016/D-020 pattern —
  // never assume another tool has correctly found this project's root).
  turbopack: {
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // D-035 canonicalised two case-study slugs onto the brand shorthands the
  // homepage already linked to. Nothing is deployed yet, but these keep any
  // shared preview URL working rather than silently 404ing.
  // Belt and braces with robots.txt: internal endpoints and the Studio are never indexed, even if linked.
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/api/:path*", headers: noindex },
      { source: "/studio-cms/:path*", headers: noindex },
    ];
  },
  async redirects() {
    return [
      { source: "/work/group-three", destination: "/work/g3it", permanent: true },
      { source: "/work/pge-smarttech", destination: "/work/pge-smart-tech", permanent: true },
      // Search Console reported a 404 here; the terms live at /terms.
      { source: "/terms-and-conditions", destination: "/terms", statusCode: 301 },
    ];
  },
};

export default nextConfig;
