/**
 * Canonical site URL for metadata (sitemap, robots, canonical tags, OG).
 * imagyn.co is the confirmed domain (D-013) but DNS is not connected until
 * Phase 10 with explicit approval (CLAUDE.md §8) — this constant is only
 * used to generate correct-shaped metadata locally, not to deploy or point
 * DNS anywhere.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.imagyn.co";

/** Published contact address (supplied by the owner). */
export const contactEmail = "hello@imagyn.co";
