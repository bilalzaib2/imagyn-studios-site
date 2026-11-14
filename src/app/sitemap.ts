import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-config";
import { pillars } from "@/lib/content";
import { getAllProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/work", "/shopify/work", "/products/imagyn-reviews", "/services", "/studio", "/insights", "/contact"].map(
    (path) => ({ url: `${siteUrl}${path}`, lastModified: new Date() }),
  );

  const serviceRoutes = pillars.map((pillar) => ({
    url: `${siteUrl}/services/${pillar.slug}`,
    lastModified: new Date(),
  }));

  // Published only — a draft project must not appear in the sitemap.
  const workRoutes = getAllProjects().map((project) => ({
    url: `${siteUrl}/work/${project.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...serviceRoutes, ...workRoutes];
}
