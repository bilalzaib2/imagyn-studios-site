/**
 * Adds the Insignia case study to Sanity as a DRAFT only — never published.
 *
 * Written with the Sanity-native `drafts.` id prefix, so it is invisible to
 * every query the live site and `npm run build` use (they read the
 * "published" perspective — see src/lib/cms/client.ts). It only becomes
 * visible when an editor opens Sanity Studio and publishes it, exactly like
 * any other draft document.
 *
 * Mirrors scripts/migrate-content.ts's own image-upload and block-mapping
 * logic field for field, scoped to the one new project, so the existing 14
 * migrated documents are never touched.
 *
 *   set -a; . ./.env.local; set +a
 *   npx sanity exec scripts/migrate-insignia.ts --with-user-token
 */
import { createReadStream, existsSync } from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";
import { caseStudies } from "../src/lib/case-studies";
import type { CaseStudy, CaseStudyBlock, ImageRef } from "../src/types/content";

const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
if (dataset !== "development") {
  throw new Error(`Refusing to write into dataset "${dataset}". Only "development" is allowed.`);
}

const SLUG = "insignia";
const found = caseStudies.find((p) => p.slug === SLUG);
if (!found) throw new Error(`"${SLUG}" not found in src/lib/case-studies.ts — nothing to migrate.`);
/** Narrowed once here so every closure below sees a definite CaseStudy, not CaseStudy | undefined. */
const project: CaseStudy = found;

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

async function seo(s: { title?: string; description?: string; ogImage?: string } | undefined, alt: string): Promise<Json | undefined> {
  if (!s) return undefined;
  const out: Json = { _type: "seo", title: s.title, description: s.description };
  if (s.ogImage) out.ogImage = await image({ src: s.ogImage, alt, width: 0, height: 0 });
  return out;
}

async function main() {
  const publishedId = `project-${project.slug}`;
  const draftId = `drafts.${publishedId}`;

  const existingPublished = await client.fetch<string | null>(`*[_id == $id][0]._id`, { id: publishedId });
  const existingDraft = await client.fetch<string | null>(`*[_id == $id][0]._id`, { id: draftId });
  if (existingPublished) {
    console.log(`"${publishedId}" is already published in Sanity. Nothing written (not touching an existing project).`);
    return;
  }

  const doc: Json = {
    _id: draftId,
    _type: "project",
    title: project.title,
    slug: { _type: "slug", current: project.slug },
    summary: project.summary,
    status: project.status,
    pillar: project.pillar,
    projectType: project.projectType,
    kicker: project.kicker,
    disclaimer: project.disclaimer,
    categories: project.categories,
    about: project.about,
    details: project.details.map((d, i) => ({ _type: "detailRow", _key: key("d", i), ...d })),
    websiteUrl: project.websiteUrl,
    publishedAt: project.publishedAt,
    hero: await image(project.hero),
    blocks: await blocks(project.blocks),
    cover: await image(project.cover),
    card: project.card ? { _type: "object", image: await image(project.card.image), label: project.card.label } : undefined,
    featured: project.featured ?? false,
    featuredOrder: project.featuredOrder,
    order: project.order,
    theme: project.theme ?? "dark",
    flow: project.flow,
    heroLayout: project.heroLayout,
    presentation: project.presentation,
    relatedProjects: project.relatedSlugs?.map((s, i) => ref(`project-${s}`, i)),
    seo: await seo(project.seo, project.title),
  };

  const clean = JSON.parse(JSON.stringify(doc)) as Json & { _id: string; _type: string };

  if (existingDraft) {
    await client.createOrReplace(clean);
    console.log(`Draft "${draftId}" already existed — replaced with the current local content (still unpublished).`);
  } else {
    await client.create(clean);
    console.log(`Created draft "${draftId}" (${uploaded} image assets uploaded). Unpublished — invisible to the live site and the build.`);
  }
  console.log(`Open it in Sanity Studio (/studio-cms) under Projects → Branding & design → ${project.title}, and click Publish when ready.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
