import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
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
  async redirects() {
    return [
      { source: "/work/group-three", destination: "/work/g3it", permanent: true },
      { source: "/work/pge-smarttech", destination: "/work/pge-smart-tech", permanent: true },
    ];
  },
};

export default nextConfig;
