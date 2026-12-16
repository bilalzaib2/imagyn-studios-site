/**
 * One-time (and safely repeatable) migration of the website's existing
 * content into the Sanity `development` dataset.
 *
 *   set -a; . ./.env.local; set +a
 *   npx sanity exec scripts/migrate-content.ts --with-user-token
 *
 * Non-destructive by default: every document has a fixed _id and is written
 * with createIfNotExists, so a document that already exists (and may have
 * been edited in Studio) is left exactly as it is. Replacing existing
 * documents with the original local content requires MIGRATE_REPLACE=1 and
 * will overwrite Studio edits. Sanity de-duplicates identical image files.
 * It only reads local files and only writes to the dataset named by
 * NEXT_PUBLIC_SANITY_DATASET, which it refuses to run against `production`.
 */
import { createReadStream, existsSync } from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";
import { caseStudies } from "../src/lib/case-studies";
import { commerceStores } from "../src/lib/content";
import { localSiteContent } from "../src/lib/page-copy";
import type { CaseStudy, CaseStudyBlock, ImageRef } from "../src/types/content";

const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
if (dataset !== "development") {
  throw new Error(`Refusing to migrate into dataset "${dataset}". Only "development" is allowed.`);
}

const client = getCliClient({ apiVersion: "2026-11-01" });
const publicDir = path.join(process.cwd(), "public");

type Json = Record<string, unknown>;
const assetCache = new Map<string, string>();
let uploaded = 0;

async function assetId(src: string): Promise<string> {
  const cached = assetCache.get(src);
  if (cached) return cached;
  const file = path.join(publicDir, src);
  if (!existsSync(file)) throw new Error(`Image file missing: ${src}`);
  const asset = await client.assets.upload("image", createReadStream(file), { filename: path.basename(file) });
  assetCache.set(src, asset._id);
  uploaded += 1;
  return asset._id;
}

/** "38% 50%" becomes a hotspot centred there. Anything else is left to the default. */
function hotspot(focal?: string) {
  const match = focal?.match(/^\s*([\d.]+)%\s+([\d.]+)%\s*$/);
  if (!match) return undefined;
  return { _type: "sanity.imageHotspot", x: Number(match[1]) / 100, y: Number(match[2]) / 100, width: 0.2, height: 0.2 };
}

async function image(ref: ImageRef | undefined, altFallback = ""): Promise<Json | undefined> {
  if (!ref) return undefined;
  const out: Json = {
    _type: "richImage",
    asset: { _type: "reference", _ref: await assetId(ref.src) },
    alt: ref.alt || altFallback,
    fit: ref.fit ?? "cover",
  };
  if (ref.caption) out.caption = ref.caption;
  const spot = hotspot(ref.focal);
  if (spot) out.hotspot = spot;
  return out;
}

const key = (prefix: string, i: number) => `${prefix}${i}`;
const keyed = <T extends Json>(items: T[], prefix: string) => items.map((item, i) => ({ _key: key(prefix, i), ...item }));

async function images(list: ImageRef[]): Promise<Json[]> {
  const out: Json[] = [];
  for (const ref of list) out.push((await image(ref)) as Json);
  return keyed(out, "i");
}

async function block(b: CaseStudyBlock): Promise<Json> {
  switch (b.type) {
    case "media":
      return { _type: "mediaBlock", layout: b.layout, align: b.align, width: b.width, frame: b.frame, image: await image(b.image) };
    case "mediaPair":
      return { _type: "mediaPairBlock", ratio: b.ratio, frame: b.frame, align: b.align, images: await images(b.images) };
    case "statement":
      return { _type: "statementBlock", text: b.text, muted: b.muted };
    case "feature":
      return { _type: "featureBlock", side: b.side, frame: b.frame, image: await image(b.image), heading: b.heading, body: b.body };
    case "stage":
      return { _type: "stageBlock", background: b.background, ink: b.ink, spacing: b.spacing, blocks: await blocks(b.blocks) };
    case "chapter":
      return { _type: "chapterBlock", index: b.index, title: b.title, note: b.note };
    case "gallery":
      return { _type: "galleryBlock", columns: b.columns, images: await images(b.images) };
    case "bento": {
      const items: Json[] = [];
      for (const [i, item] of b.items.entries()) {
        items.push({ _type: "bentoItem", _key: key("b", i), image: await image(item.image), span: item.span });
      }
      return { _type: "bentoBlock", items };
    }
    case "quote":
      return { _type: "quoteBlock", text: b.text, attribution: b.attribution };
    case "text":
      return { _type: "textBlock", heading: b.heading, body: b.body };
    case "palette":
      return {
        _type: "paletteBlock",
        note: b.note,
        frame: b.frame,
        width: b.width,
        swatches: b.swatches.map((s, i) => ({ _type: "swatch", _key: key("s", i), name: s.name, hex: s.hex })),
      };
    case "screens":
      return { _type: "screensBlock", domain: b.domain, images: await images(b.images) };
    case "video":
      return { _type: "videoBlock", src: b.src, poster: await image(b.poster), caption: b.caption };
    default: {
      const never: never = b;
      throw new Error(`Unhandled block type: ${JSON.stringify(never)}`);
    }
  }
}

async function blocks(list: CaseStudyBlock[]): Promise<Json[]> {
  const out: Json[] = [];
  for (const b of list) out.push(await block(b));
  return keyed(out, "k");
}

const ref = (id: string, i: number) => ({ _type: "reference", _key: key("r", i), _ref: id });
const textList = (items: { title: string; body: string }[]) => items.map((it, i) => ({ _type: "titledText", _key: key("t", i), ...it }));
const links = (items: { label: string; href: string }[]) => items.map((it, i) => ({ _type: "navLink", _key: key("l", i), ...it }));

async function seo(s: { title?: string; description?: string; ogImage?: string } | undefined, alt: string): Promise<Json | undefined> {
  if (!s) return undefined;
  const out: Json = { _type: "seo", title: s.title, description: s.description };
  if (s.ogImage) out.ogImage = await image({ src: s.ogImage, alt, width: 0, height: 0 });
  return out;
}

async function project(p: CaseStudy, order: number): Promise<Json> {
  return {
    _id: `project-${p.slug}`,
    _type: "project",
    title: p.title,
    slug: { _type: "slug", current: p.slug },
    summary: p.summary,
    status: p.status,
    pillar: p.pillar,
    projectType: p.projectType,
    kicker: p.kicker,
    disclaimer: p.disclaimer,
    categories: p.categories,
    about: p.about,
    details: p.details.map((d, i) => ({ _type: "detailRow", _key: key("d", i), ...d })),
    websiteUrl: p.websiteUrl,
    publishedAt: p.publishedAt,
    hero: await image(p.hero),
    blocks: await blocks(p.blocks),
    cover: await image(p.cover),
    card: p.card ? { _type: "object", image: await image(p.card.image), label: p.card.label } : undefined,
    featured: p.featured ?? false,
    featuredOrder: p.featuredOrder,
    order: p.order ?? order,
    theme: p.theme ?? "dark",
    flow: p.flow,
    heroLayout: p.heroLayout,
    presentation: p.presentation,
    relatedProjects: p.relatedSlugs?.map((s, i) => ref(`project-${s}`, i)),
    seo: await seo(p.seo, p.title),
  };
}

/** Storefront marks live in content.ts, keyed by domain; they become the project's `logo`. */
async function storefrontLogos(): Promise<Map<string, ImageRef>> {
  return new Map(commerceStores.map((s) => [new URL(s.url).host, s.logo]));
}

async function main() {
  const docs: Json[] = [];
  const logos = await storefrontLogos();

  for (const [i, p] of caseStudies.entries()) {
    const doc = await project(p, i + 1);
    const logo = p.websiteUrl ? logos.get(new URL(p.websiteUrl).host) : undefined;
    if (logo) doc.logo = await image(logo);
    docs.push(doc);
  }

  const c = localSiteContent;
  docs.push({
    _id: "siteSettings",
    _type: "siteSettings",
    title: c.site.title,
    description: c.site.description,
    headerCtaLabel: c.site.headerCtaLabel,
    nav: links(c.site.nav),
    footerTagline: c.site.footerTagline,
    footerServices: links(c.site.footerServices),
    footerLinks: links(c.site.footerLinks),
  });
  docs.push({
    _id: "homePage",
    _type: "homePage",
    ...c.home,
    processSteps: textList(c.home.processSteps),
    seo: await seo(c.home.seo, c.home.heroHeading),
  });
  docs.push({ _id: "servicesPage", _type: "servicesPage", ...c.services, seo: await seo(c.services.seo, c.services.heading) });
  docs.push({
    _id: "studioPage",
    _type: "studioPage",
    ...c.studio,
    principles: textList(c.studio.principles),
    processSteps: textList(c.studio.processSteps),
    seo: await seo(c.studio.seo, c.studio.heading),
  });

  for (const p of c.pillars) {
    docs.push({
      _id: `pillar-${p.slug}`,
      _type: "pillar",
      name: p.name,
      shortName: p.shortName,
      slug: { _type: "slug", current: p.slug },
      order: p.order,
      tagline: p.tagline,
      description: p.description,
      indexServices: p.indexServices,
      serviceGroups: p.serviceGroups.map((g, i) => ({ _type: "serviceGroup", _key: key("g", i), ...g })),
      highlightTitle: p.highlight.title,
      highlightBody: p.highlight.body,
      process: textList(p.process),
    });
  }

  const pr = c.product;
  docs.push({
    _id: `product-${pr.slug}`,
    _type: "product",
    name: pr.name,
    slug: { _type: "slug", current: pr.slug },
    tagline: pr.tagline,
    brief: pr.brief,
    navBrief: pr.navBrief,
    ownershipLine: pr.ownershipLine,
    disciplines: pr.disciplines,
    listingUrl: pr.listingUrl,
    listingLabel: pr.listingLabel,
    icon: await image(pr.icon),
    dashboardImage: await image(pr.dashboardImage),
    workspaceImage: await image(pr.workspaceImage),
    capabilities: textList(pr.capabilities),
    builtHeading: pr.builtHeading,
    builtBody: pr.builtBody,
    ctaHeading: pr.ctaHeading,
    seo: await seo(pr.seo, pr.name),
  });

  // Strip undefined so optional fields are simply absent, then write in one transaction.
  const clean = docs.map((d) => JSON.parse(JSON.stringify(d)) as Json & { _id: string; _type: string });
  const tx = client.transaction();
  const replace = process.env.MIGRATE_REPLACE === "1";
  for (const d of clean) {
    if (replace) tx.createOrReplace(d);
    else tx.createIfNotExists(d);
  }
  await tx.commit();

  console.log(`${process.env.MIGRATE_REPLACE === "1" ? "REPLACED" : "Created if missing:"} ${clean.length} documents in "${dataset}" (${uploaded} image files uploaded).`);
  for (const d of clean) console.log(`  ${d._type.padEnd(13)} ${d._id}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
