import { cache } from "react";
import { caseStudies } from "@/lib/case-studies";
import { localSiteContent } from "@/lib/page-copy";
import type { CaseStudy, ImageRef } from "@/types/content";
import type { SiteContent } from "@/types/site-content";
import { cmsEnabled, cmsFetch } from "./client";
import { mapImage, mapProject, projectLogo } from "./map";
import type { LegalKind, LegalPageContent } from "@/types/legal";
import { localLegalPage } from "@/lib/legal-copy";
import { LEGAL_QUERY, LEGAL_TAGS, PROJECTS_QUERY, PROJECT_TAGS, SITE_QUERY, SITE_TAGS } from "./queries";

type Raw = Record<string, unknown>;

/**
 * Fills any field a Sanity project is missing from its local twin (same
 * slug), so publishing a half-filled document can never blank a page. Only
 * missing values are filled; anything the editor has written wins.
 */
function completeFromLocal(p: CaseStudy, local: CaseStudy | undefined): CaseStudy {
  if (!local) return p;
  const empty = (v: unknown) => v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);
  const out: CaseStudy = { ...p };
  const fill = <K extends keyof CaseStudy>(key: K) => {
    if (empty(out[key])) out[key] = local[key];
  };
  for (const key of ["title", "summary", "categories", "pillar", "about", "details", "hero", "cover", "card", "blocks", "seo", "websiteUrl", "theme", "flow", "heroLayout", "presentation", "kicker"] as const) fill(key);
  // A self-initiated concept must always carry its non-affiliation notice.
  if (out.projectType === "self-initiated") fill("disclaimer");
  return out;
}

/**
 * Projects, from Sanity when enabled, otherwise (or on any failure, or if
 * Sanity returns far fewer than exist locally) from the local file.
 * Memoised per request.
 */
export const loadProjects = cache(async (): Promise<{ projects: CaseStudy[]; logos: Map<string, ImageRef> }> => {
  const logos = new Map<string, ImageRef>();
  if (cmsEnabled) {
    const rows = await cmsFetch<Raw[]>(PROJECTS_QUERY, PROJECT_TAGS);
    const minimum = Math.ceil(caseStudies.length / 2);
    if (rows && rows.length >= minimum) {
      const localBySlug = new Map(caseStudies.map((p) => [p.slug, p]));
      for (const row of rows) {
        const logo = projectLogo(row);
        if (logo && typeof row.websiteUrl === "string") logos.set(new URL(row.websiteUrl).host, logo);
      }
      return { projects: rows.map(mapProject).map((p) => completeFromLocal(p, localBySlug.get(p.slug))), logos };
    }
    if (rows) console.error(`[cms] Sanity returned ${rows.length} projects (expected at least ${minimum}); using local projects.`);
  }
  return { projects: caseStudies, logos };
});

/**
 * Field-by-field merge: anything missing, empty or null in the CMS keeps its
 * local value, so a half-filled document can never blank part of a page.
 */
function merge<T>(local: T, remote: unknown): T {
  if (remote === null || remote === undefined || remote === "") return local;
  if (Array.isArray(local)) return (Array.isArray(remote) && remote.length > 0 ? remote : local) as T;
  if (typeof local === "object" && local !== null) {
    if (typeof remote !== "object") return local;
    const out: Raw = { ...(local as Raw) };
    for (const key of Object.keys(local as Raw)) out[key] = merge((local as Raw)[key], (remote as Raw)[key]);
    return out as T;
  }
  return (typeof remote === typeof local ? remote : local) as T;
}

const imageOr = (remote: unknown, local: ImageRef): ImageRef => mapImage(remote) ?? local;

export const getSiteContent = cache(async (): Promise<SiteContent> => {
  if (!cmsEnabled) return localSiteContent;
  const remote = await cmsFetch<Raw>(SITE_QUERY, SITE_TAGS);
  if (!remote) return localSiteContent;

  const pillars = localSiteContent.pillars.map((local) => {
    const match = (Array.isArray(remote.pillars) ? (remote.pillars as Raw[]) : []).find((p) => p.slug === local.slug);
    return merge(local, match);
  });
  pillars.sort((a, b) => a.order - b.order);

  const rp = (remote.product ?? {}) as Raw;
  const localProduct = localSiteContent.product;
  const slug = typeof rp.slug === "string" ? rp.slug : localProduct.slug;
  const product = {
    ...merge({ ...localProduct, icon: undefined, dashboardImage: undefined, workspaceImage: undefined }, rp),
    slug,
    pageHref: `/products/${slug}`,
    icon: imageOr(rp.icon, localProduct.icon),
    dashboardImage: imageOr(rp.dashboardImage, localProduct.dashboardImage),
    workspaceImage: imageOr(rp.workspaceImage, localProduct.workspaceImage),
  } as SiteContent["product"];

  return {
    site: merge(localSiteContent.site, remote.site),
    home: merge(localSiteContent.home, remote.home),
    services: merge(localSiteContent.services, remote.services),
    studio: merge(localSiteContent.studio, remote.studio),
    pillars,
    product,
    work: merge(localSiteContent.work, remote.work),
    shopifyWork: merge(localSiteContent.shopifyWork, remote.shopifyWork),
    contact: merge(localSiteContent.contact, remote.contact),
  };
});

/**
 * A policy page, from Sanity when enabled. Every field falls back to the
 * local draft, so an emptied field never blanks part of a legal page.
 */
export const getLegalPage = cache(async (kind: LegalKind): Promise<LegalPageContent> => {
  const local = localLegalPage(kind);
  if (!cmsEnabled) return local;
  const remote = await cmsFetch<Raw>(LEGAL_QUERY, LEGAL_TAGS, { kind });
  if (!remote) return local;
  const merged = merge(local, remote);
  // Remote sections come back without `bullets` when unset; keep them optional.
  return { ...merged, sections: merged.sections.map((s) => ({ ...s, paragraphs: s.paragraphs ?? [] })) };
});
