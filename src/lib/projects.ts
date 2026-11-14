import { caseStudies } from "@/lib/case-studies";
import type { CaseStudy, ImageRef, PillarSlug, Project } from "@/types/content";

/**
 * The single point of access for portfolio data (D-040).
 *
 * **No component may import `caseStudies` directly.** Everything reads
 * through the accessors below, which is what keeps a future Sanity
 * migration cheap: reimplement these functions as Sanity queries and every
 * page, card and block keeps working unchanged.
 *
 * Draft filtering happens here too, so `status: "draft"` behaves correctly
 * long before a CMS exists — a draft is simply absent from listings, from
 * `generateStaticParams`, and from the sitemap.
 */

/** Published projects, in the owner's chosen order. */
export function getAllProjects(): CaseStudy[] {
  return caseStudies
    .filter((p) => p.status === "published")
    .slice()
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER));
}

export function getProject(slug: string): CaseStudy | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

/** Homepage featured selection, in `featuredOrder`. */
export function getFeaturedProjects(): CaseStudy[] {
  return getAllProjects()
    .filter((p) => p.featured)
    .sort((a, b) => (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) - (b.featuredOrder ?? Number.MAX_SAFE_INTEGER));
}

/**
 * What to show at the end of a case study: the project's own `relatedSlugs`
 * when set, otherwise the next ones in order, wrapping around. Never the
 * project itself.
 */
export function getRelatedProjects(slug: string, count = 2): CaseStudy[] {
  const current = getProject(slug);
  if (!current) return [];
  // Neighbours stay within the project's own pillar, so a branding case study never hands off to a storefront.
  const all = getProjectsByPillar(current.pillar);

  if (current.relatedSlugs?.length) {
    const picked = current.relatedSlugs
      .map((s) => all.find((p) => p.slug === s))
      .filter((p): p is CaseStudy => Boolean(p) && p!.slug !== slug);
    if (picked.length) return picked.slice(0, count);
  }

  const index = all.findIndex((p) => p.slug === slug);
  return Array.from({ length: Math.min(count, all.length - 1) }, (_, i) => all[(index + 1 + i) % all.length]).filter(
    (p): p is CaseStudy => Boolean(p) && p.slug !== slug,
  );
}

/** The immediate next project, for next-project navigation. */
export function getNextProject(slug: string): CaseStudy | undefined {
  const current = getProject(slug);
  if (!current) return undefined;
  const all = getProjectsByPillar(current.pillar);
  const index = all.findIndex((p) => p.slug === slug);
  if (index === -1 || all.length < 2) return undefined;
  return all[(index + 1) % all.length];
}

/**
 * Adapter to the older `Project` shape, so `/work`'s existing grid, cards
 * and filter keep working untouched while there is still only one source of
 * truth. `/work`'s redesign is a separate, gated piece of work.
 */
export function getProjectCards(): Project[] {
  return getAllProjects().map((p) => ({
    slug: p.slug,
    title: p.title,
    summary: p.summary,
    category: p.categories[0],
    pillar: p.pillar,
    placeholder: false,
    // Deliberately empty: no project has a confirmed year (D-OPEN-27).
    year: p.details.find((d) => d.label === "Year")?.value ?? "",
    services: p.details.find((d) => d.label === "Discipline")?.value.split(", ") ?? [],
    image: p.cover ? { src: p.cover.src, alt: p.cover.alt, fit: p.cover.fit } : undefined,
    projectType: p.projectType,
    disclaimer: p.disclaimer,
  }));
}

/** Published projects of one pillar, in order. A project belongs to exactly one pillar, so no project is listed twice. */
export function getProjectsByPillar(pillar: PillarSlug): CaseStudy[] {
  return getAllProjects().filter((p) => p.pillar === pillar);
}

/** What a gallery card needs — plain data, safe to hand to a client component. */
export interface ProjectListing {
  slug: string;
  title: string;
  summary: string;
  categories: string[];
  /** Shown instead of the disciplines for a self-initiated concept, so the label travels with the name. */
  concept?: string;
  image: ImageRef;
}

/**
 * /work: the studio's design portfolio. Reads the branding pillar only —
 * Shopify builds live at /shopify/work and Imagyn Reviews under the AI
 * service. The listing image is the project's own hero, which every
 * project already frames to read well wide.
 */
export function getDesignListings(): ProjectListing[] {
  return getProjectsByPillar("branding-design").flatMap((p) => {
    const image = p.hero ?? p.cover;
    if (!image) return [];
    return [
      {
        slug: p.slug,
        title: p.title,
        summary: p.summary,
        categories: p.categories,
        concept: p.projectType === "self-initiated" ? p.kicker : undefined,
        image,
      },
    ];
  });
}
