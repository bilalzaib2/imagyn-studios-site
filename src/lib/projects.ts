import { cmsEnabled } from "@/lib/cms/client";
import { loadProjects } from "@/lib/cms";
import { storefrontCards } from "@/lib/content";
import type { CaseStudy, ImageRef, PillarSlug, Project, ShowcaseCard } from "@/types/content";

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
export async function getAllProjects(): Promise<CaseStudy[]> {
  const { projects } = await loadProjects();
  return projects
    .filter((p) => p.status === "published")
    .slice()
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER));
}

export async function getProject(slug: string): Promise<CaseStudy | undefined> {
  return (await getAllProjects()).find((p) => p.slug === slug);
}

/** Homepage featured selection, in `featuredOrder`. */
export async function getFeaturedProjects(): Promise<CaseStudy[]> {
  return (await getAllProjects())
    .filter((p) => p.featured)
    .sort((a, b) => (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) - (b.featuredOrder ?? Number.MAX_SAFE_INTEGER));
}

/**
 * What to show at the end of a case study: the project's own `relatedSlugs`
 * when set, otherwise the next ones in order, wrapping around. Never the
 * project itself.
 */
export async function getRelatedProjects(slug: string, count = 2): Promise<CaseStudy[]> {
  const current = await getProject(slug);
  if (!current) return [];
  // Neighbours stay within the project's own pillar, so a branding case study never hands off to a storefront.
  const all = await getProjectsByPillar(current.pillar);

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
export async function getNextProject(slug: string): Promise<CaseStudy | undefined> {
  const current = await getProject(slug);
  if (!current) return undefined;
  const all = await getProjectsByPillar(current.pillar);
  const index = all.findIndex((p) => p.slug === slug);
  if (index === -1 || all.length < 2) return undefined;
  return all[(index + 1) % all.length];
}

/**
 * Adapter to the older `Project` shape, so `/work`'s existing grid, cards
 * and filter keep working untouched while there is still only one source of
 * truth. `/work`'s redesign is a separate, gated piece of work.
 */
export async function getProjectCards(): Promise<Project[]> {
  return (await getAllProjects()).map((p) => ({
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
export async function getProjectsByPillar(pillar: PillarSlug): Promise<CaseStudy[]> {
  return (await getAllProjects()).filter((p) => p.pillar === pillar);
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
export async function getDesignListings(): Promise<ProjectListing[]> {
  return (await getProjectsByPillar("branding-design")).flatMap((p) => {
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

/**
 * Homepage branding carousel: every published branding project, from the
 * same source as /work. Featured projects lead in `featuredOrder`, the rest
 * follow in portfolio order. A project's `card` overrides the image and
 * label; without one it falls back to its cover and categories, so adding a
 * project to the data adds it here.
 */
export async function getShowcaseCards(): Promise<ShowcaseCard[]> {
  const rank = (p: CaseStudy) => (p.featured ? (p.featuredOrder ?? 0) : Number.MAX_SAFE_INTEGER);
  return (await getProjectsByPillar("branding-design"))
    .slice()
    .sort((a, b) => rank(a) - rank(b))
    .flatMap((p) => {
      const image = p.card?.image ?? p.cover;
      if (!image) return [];
      return [
        {
          key: p.slug,
          title: p.title,
          discipline: p.card?.label ?? p.categories.join(", "),
          href: `/work/${p.slug}`,
          image: { src: image.src, alt: image.alt, width: image.width, height: image.height, focal: image.focal },
          presentation: "artwork" as const,
        },
      ];
    });
}

/**
 * Homepage Shopify storefront cards. From Sanity, each is a Shopify project
 * with a live URL and a brand mark; the local fallback is the original list.
 */
export async function getStorefrontCards(): Promise<ShowcaseCard[]> {
  if (!cmsEnabled) return storefrontCards;
  const { logos } = await loadProjects();
  const cards = (await getProjectsByPillar("shopify-commerce")).flatMap((p) => {
    if (!p.cover || !p.websiteUrl) return [];
    const domain = new URL(p.websiteUrl).host;
    const logo = logos.get(domain);
    if (!logo) return [];
    return [
      {
        key: domain,
        title: p.title,
        discipline: "Shopify storefront",
        href: p.websiteUrl,
        external: true,
        image: { src: p.cover.src, alt: `${p.title} storefront homepage`, width: p.cover.width, height: p.cover.height },
        presentation: "screen" as const,
        logo: { src: logo.src, alt: logo.alt, width: logo.width, height: logo.height },
        domain,
      },
    ];
  });
  return cards.length > 0 ? cards : storefrontCards;
}
