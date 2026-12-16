import type { CaseStudy, CaseStudyBlock, ImageRef } from "@/types/content";

/** GROQ returns null for anything missing; the app's types use undefined. */
type Raw = Record<string, unknown>;
const str = (v: unknown): string | undefined => (typeof v === "string" && v !== "" ? v : undefined);
const num = (v: unknown): number | undefined => (typeof v === "number" ? v : undefined);
const arr = (v: unknown): Raw[] => (Array.isArray(v) ? (v as Raw[]) : []);

export function mapImage(raw: unknown): ImageRef | undefined {
  const r = raw as Raw | null;
  const src = str(r?.src);
  if (!r || !src) return undefined;
  const fx = num(r.fx);
  const fy = num(r.fy);
  return {
    src,
    alt: str(r.alt) ?? "",
    width: num(r.width) ?? 0,
    height: num(r.height) ?? 0,
    focal: fx !== undefined && fy !== undefined ? `${Math.round(fx * 100)}% ${Math.round(fy * 100)}%` : undefined,
    fit: r.fit === "contain" ? "contain" : undefined,
    caption: str(r.caption),
  };
}

const img = (v: unknown): ImageRef => mapImage(v) as ImageRef;
const imgs = (v: unknown): ImageRef[] => arr(v).flatMap((i) => mapImage(i) ?? []);

function mapBlock(b: Raw): CaseStudyBlock | null {
  switch (b._type) {
    case "mediaBlock":
      return { type: "media", layout: b.layout as "wide", align: str(b.align) as undefined, width: str(b.width) as undefined, frame: str(b.frame) as undefined, image: img(b.image) };
    case "mediaPairBlock":
      return { type: "mediaPair", ratio: str(b.ratio) as undefined, frame: str(b.frame) as undefined, align: str(b.align) as undefined, images: imgs(b.images) as [ImageRef, ImageRef] };
    case "statementBlock":
      return { type: "statement", text: str(b.text) ?? "", muted: str(b.muted) };
    case "featureBlock":
      return { type: "feature", side: str(b.side) as undefined, frame: str(b.frame) as undefined, image: img(b.image), heading: str(b.heading), body: str(b.body) ?? "" };
    case "stageBlock":
      return { type: "stage", background: str(b.background) ?? "#ffffff", ink: b.ink === "light" ? "light" : "dark", spacing: str(b.spacing) as undefined, blocks: mapBlocks(b.blocks) };
    case "chapterBlock":
      return { type: "chapter", index: str(b.index), title: str(b.title) ?? "", note: str(b.note) };
    case "galleryBlock":
      return { type: "gallery", columns: (num(b.columns) as 2 | 3 | undefined) ?? undefined, images: imgs(b.images) };
    case "bentoBlock":
      return { type: "bento", items: arr(b.items).map((i) => ({ image: img(i.image), span: str(i.span) as undefined })) };
    case "quoteBlock":
      return { type: "quote", text: str(b.text) ?? "", attribution: str(b.attribution) };
    case "textBlock":
      return { type: "text", heading: str(b.heading), body: str(b.body) ?? "" };
    case "paletteBlock":
      return {
        type: "palette",
        note: str(b.note),
        frame: str(b.frame) as undefined,
        width: str(b.width) as undefined,
        swatches: arr(b.swatches).map((s) => ({ name: str(s.name) ?? "", hex: str(s.hex) ?? "#000000" })),
      };
    case "screensBlock":
      return { type: "screens", domain: str(b.domain), images: imgs(b.images) };
    case "videoBlock":
      return { type: "video", src: str(b.src) ?? "", poster: img(b.poster), caption: str(b.caption) };
    default:
      return null;
  }
}

export function mapBlocks(v: unknown): CaseStudyBlock[] {
  return arr(v).flatMap((b) => mapBlock(b) ?? []);
}

export function mapProject(r: Raw): CaseStudy {
  const seo = r.seo as Raw | null;
  const card = r.card as Raw | null;
  const cardImage = mapImage(card?.image);
  return {
    slug: str(r.slug) ?? "",
    title: str(r.title) ?? "",
    summary: str(r.summary) ?? "",
    status: r.status === "published" ? "published" : "draft",
    publishedAt: str(r.publishedAt),
    featured: r.featured === true ? true : undefined,
    featuredOrder: num(r.featuredOrder),
    order: num(r.order),
    categories: Array.isArray(r.categories) ? (r.categories as string[]) : [],
    pillar: r.pillar as CaseStudy["pillar"],
    projectType: r.projectType === "self-initiated" ? "self-initiated" : "client",
    presentation: str(r.presentation) as CaseStudy["presentation"],
    theme: str(r.theme) as CaseStudy["theme"],
    kicker: str(r.kicker),
    flow: str(r.flow) as CaseStudy["flow"],
    heroLayout: str(r.heroLayout) as CaseStudy["heroLayout"],
    disclaimer: str(r.disclaimer),
    about: Array.isArray(r.about) ? (r.about as string[]) : undefined,
    details: arr(r.details).map((d) => ({ label: str(d.label) ?? "", value: str(d.value) ?? "" })),
    card: cardImage ? { image: cardImage, label: str(card?.label) ?? "" } : undefined,
    cover: mapImage(r.cover),
    hero: mapImage(r.hero),
    blocks: mapBlocks(r.blocks),
    websiteUrl: str(r.websiteUrl),
    relatedSlugs: Array.isArray(r.relatedSlugs) && r.relatedSlugs.length ? (r.relatedSlugs as string[]) : undefined,
    seo: seo ? { title: str(seo.title), description: str(seo.description), ogImage: str(seo.ogImage) } : undefined,
  };
}

/** The brand mark for a storefront card, when the project has one. */
export const projectLogo = (r: Raw): ImageRef | undefined => mapImage(r.logo);
