import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-config";
import { getSiteContent } from "@/lib/cms";
import { getAllProjects } from "@/lib/projects";

// /insights is left out while it is empty (it is noindex). No page carries a real modification date yet, so lastModified is omitted rather than reporting the build time.
// Vercel emits metadata routes like this one as a static file at build time even when the underlying
// fetches are tagged for on-demand revalidation (https://github.com/vercel/next.js/issues/99055), so a
// Sanity publish/unpublish never reached it. force-dynamic makes the route itself execute per request;
// the CMS data it reads still comes from the tagged, hour-cached fetch in src/lib/cms/client.ts, so a
// webhook-triggered revalidateTag("project") is reflected immediately, with that 1-hour cache as the
// time-based fallback if a webhook delivery is ever missed.
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ["", "/work", "/shopify/work", "/products/imagyn-reviews", "/services", "/studio", "/contact", "/privacy", "/terms", "/cookies", "/accessibility"].map(
    (path) => ({ url: `${siteUrl}${path}` }),
  );

  const { pillars } = await getSiteContent();
  const serviceRoutes = pillars.map((pillar) => ({
    url: `${siteUrl}/services/${pillar.slug}`,
  }));

  // Published only — a draft project must not appear in the sitemap.
  const workRoutes = (await getAllProjects()).map((project) => ({
    url: `${siteUrl}/work/${project.slug}`,
  }));

  return [...staticRoutes, ...serviceRoutes, ...workRoutes];
}
