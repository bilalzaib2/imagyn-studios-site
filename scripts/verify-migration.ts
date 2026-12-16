/**
 * Read-only audit: is everything in the local content also in Sanity, and
 * does it map back to exactly the same thing? Compares every project field
 * by field (images by alt, fit, caption, focal point and pixel size), checks
 * that every image URL resolves, and reports missing fields and SEO gaps.
 *
 *   set -a; . ./.env.local; set +a
 *   npx sanity exec scripts/verify-migration.ts --with-user-token
 */
import { getCliClient } from "sanity/cli";
import { caseStudies } from "../src/lib/case-studies";
import { mapProject } from "../src/lib/cms/map";
import { PROJECTS_QUERY } from "../src/lib/cms/queries";
import { commerceStores } from "../src/lib/content";
import type { ImageRef } from "../src/types/content";

const client = getCliClient({ apiVersion: "2026-11-01" });
const problems: string[] = [];
const note = (slug: string, msg: string) => problems.push(`${slug}: ${msg}`);

/** An image compared on everything that affects rendering, except the CDN address. */
const sig = (i?: ImageRef) =>
  i ? JSON.stringify({ alt: i.alt, w: i.width, h: i.height, fit: i.fit ?? "cover", cap: i.caption ?? null, focal: i.focal ?? null }) : "none";

/** Every image in a value, in order, so two structures can be compared image for image. */
function collectImages(value: unknown, out: ImageRef[] = []): ImageRef[] {
  if (Array.isArray(value)) value.forEach((v) => collectImages(v, out));
  else if (value && typeof value === "object") {
    const o = value as Record<string, unknown>;
    if (typeof o.src === "string" && typeof o.alt === "string") out.push(o as unknown as ImageRef);
    else Object.values(o).forEach((v) => collectImages(v, out));
  }
  return out;
}

/** JSON with keys in a fixed order, so two equal structures always compare equal. */
function stable(value: unknown): string {
  return JSON.stringify(value, (_key, v) =>
    v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.entries(v as Record<string, unknown>).sort(([x], [y]) => x.localeCompare(y))) : v,
  );
}

/** The structure with images reduced to their signature, so everything else compares exactly. */
function normal(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normal);
  if (value && typeof value === "object") {
    const o = value as Record<string, unknown>;
    if (typeof o.src === "string" && typeof o.alt === "string") return `IMG:${sig(o as unknown as ImageRef)}`;
    return Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined).map(([k, v]) => [k, normal(v)]));
  }
  return value;
}

async function main() {
  const rows = await client.fetch<Record<string, unknown>[]>(PROJECTS_QUERY);
  const remote = new Map(rows.map((r) => [String(r.slug), mapProject(r)]));
  const urls = new Set<string>();

  console.log(`Local projects: ${caseStudies.length}. Sanity projects: ${remote.size}.\n`);
  console.log("slug".padEnd(18), "pillar".padEnd(20), "images".padEnd(8), "blocks".padEnd(8), "result");

  for (const local of caseStudies) {
    const r = remote.get(local.slug);
    if (!r) {
      note(local.slug, "MISSING in Sanity");
      continue;
    }
    // `relatedSlugs` and ogImage addresses legitimately differ in form; everything else must match.
    // An unset theme means the default (dark), which Sanity stores explicitly.
    const a = normal({ ...local, theme: local.theme ?? "dark", seo: local.seo ? { title: local.seo.title, description: local.seo.description } : undefined }) as Record<string, unknown>;
    const b = normal({ ...r, seo: r.seo ? { title: r.seo.title, description: r.seo.description } : undefined }) as Record<string, unknown>;
    const wrong: string[] = [];
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (stable(a[key]) !== stable(b[key])) wrong.push(key);
    }
    for (const w of wrong) note(local.slug, `field "${w}" differs from local`);

    const imgs = collectImages(r);
    imgs.forEach((i) => urls.add(i.src));
    const expected = collectImages(local).length;
    if (imgs.length !== expected) note(local.slug, `image count ${imgs.length} in Sanity vs ${expected} local`);
    for (const i of imgs) if (!i.alt) note(local.slug, `image without alt text: ${i.src.split("/").pop()}`);

    // Required-by-the-site fields that a project must never lack.
    for (const f of ["title", "summary", "pillar", "cover"] as const) if (!r[f]) note(local.slug, `empty required field "${f}"`);
    if (r.projectType === "self-initiated" && !r.disclaimer) note(local.slug, "self-initiated project without disclaimer");
    if (!r.seo?.title || !r.seo?.description) note(local.slug, "SEO title or description missing");

    console.log(local.slug.padEnd(18), r.pillar.padEnd(20), String(imgs.length).padEnd(8), String(r.blocks.length).padEnd(8), wrong.length ? `DIFFERS (${wrong.join(",")})` : "identical to local");
  }

  const extra = [...remote.keys()].filter((s) => !caseStudies.some((c) => c.slug === s));
  if (extra.length) console.log(`\nIn Sanity but not local (new projects): ${extra.join(", ")}`);

  // Storefront marks.
  const logos = rows.filter((r) => (r.logo as { src?: string } | null)?.src).length;
  if (logos !== commerceStores.length) note("storefront logos", `${logos} in Sanity vs ${commerceStores.length} local`);

  // Every distinct image must resolve.
  let ok = 0;
  for (const url of urls) {
    const res = await fetch(url, { method: "HEAD" });
    if (res.ok) ok += 1;
    else note("image", `${res.status} for ${url}`);
  }
  console.log(`\nDistinct image URLs: ${urls.size}, resolving: ${ok}. Storefront logos: ${logos}.`);

  // Dangling image references anywhere in the dataset.
  const dangling = await client.fetch<number>(`count(*[defined(asset._ref)])`);
  console.log(`Documents holding an image reference at top level: ${dangling}`);

  console.log(problems.length ? `\nPROBLEMS (${problems.length}):\n- ${problems.join("\n- ")}` : "\nNo problems found.");
  if (problems.length) process.exitCode = 1;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
