/**
 * Read-only check of the Insignia draft against the local content: does it
 * map back to exactly the same CaseStudy, are there any duplicate
 * (published) documents, do every image's URL and alt text check out, and
 * do the /work filter counts come out right. Mirrors verify-migration.ts,
 * scoped to this one project, and also fetches the draft explicitly (the
 * site's own PROJECTS_QUERY only ever sees published documents).
 *
 *   set -a; . ./.env.local; set +a
 *   npx sanity exec scripts/verify-insignia.ts --with-user-token
 */
import { getCliClient } from "sanity/cli";
import { caseStudies } from "../src/lib/case-studies";
import { mapProject } from "../src/lib/cms/map";
import type { ImageRef } from "../src/types/content";

// "raw" perspective: includes drafts.* documents, which the site's own "published"-perspective client never sees.
const client = getCliClient({ apiVersion: "2026-11-01" }).withConfig({ perspective: "raw" });
const SLUG = "insignia";
const problems: string[] = [];
const note = (msg: string) => problems.push(msg);

const sig = (i?: ImageRef) =>
  i ? JSON.stringify({ alt: i.alt, w: i.width, h: i.height, fit: i.fit ?? "cover", cap: i.caption ?? null, focal: i.focal ?? null }) : "none";

function collectImages(value: unknown, out: ImageRef[] = []): ImageRef[] {
  if (Array.isArray(value)) value.forEach((v) => collectImages(v, out));
  else if (value && typeof value === "object") {
    const o = value as Record<string, unknown>;
    if (typeof o.src === "string" && typeof o.alt === "string") out.push(o as unknown as ImageRef);
    else Object.values(o).forEach((v) => collectImages(v, out));
  }
  return out;
}

function stable(value: unknown): string {
  return JSON.stringify(value, (_key, v) =>
    v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.entries(v as Record<string, unknown>).sort(([x], [y]) => x.localeCompare(y))) : v,
  );
}

function normal(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normal);
  if (value && typeof value === "object") {
    const o = value as Record<string, unknown>;
    if (typeof o.src === "string" && typeof o.alt === "string") return `IMG:${sig(o as unknown as ImageRef)}`;
    return Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined).map(([k, v]) => [k, normal(v)]));
  }
  return value;
}

// Same image-shaping GROQ the site's own PROJECTS_QUERY uses (src/lib/cms/queries.ts),
// applied directly to the draft document so the comparison is apples to apples.
const IMG = "{ alt, caption, fit, 'fx': hotspot.x, 'fy': hotspot.y, 'src': asset->url, 'width': asset->metadata.dimensions.width, 'height': asset->metadata.dimensions.height }";
const LEAF = `..., image${IMG}, poster${IMG}, images[]${IMG}, items[]{ ..., image${IMG} }`;
const BLOCKS_L3 = `blocks[]{ ${LEAF} }`;
const BLOCKS_L2 = `blocks[]{ ${LEAF}, ${BLOCKS_L3} }`;
const BLOCKS = `blocks[]{ ${LEAF}, ${BLOCKS_L2} }`;
const DRAFT_QUERY = `*[_id == $id][0]{
  ..., 'slug': slug.current, hero${IMG}, cover${IMG}, logo${IMG}, card{ label, image${IMG} }, ${BLOCKS},
  'relatedSlugs': relatedProjects[]->slug.current, seo{ title, description, 'ogImage': ogImage.asset->url }
}`;

async function main() {
  const local = caseStudies.find((p) => p.slug === SLUG);
  if (!local) throw new Error(`"${SLUG}" not found locally.`);

  const publishedId = `project-${SLUG}`;
  const draftId = `drafts.${publishedId}`;

  // 1. Duplicate check: exactly one document for this slug, and it must be the draft, not the published one.
  const ids = await client.fetch<string[]>(`*[_type == "project" && slug.current == $slug]._id`, { slug: SLUG });
  console.log(`Documents with slug "${SLUG}": ${ids.length > 0 ? ids.join(", ") : "(none)"}`);
  if (ids.length === 0) note("no document found for this slug at all");
  if (ids.length > 1) note(`duplicate documents for slug "${SLUG}": ${ids.join(", ")}`);
  if (ids.includes(publishedId)) note(`a PUBLISHED document "${publishedId}" already exists — this would have been a duplicate, not a draft`);
  if (!ids.includes(draftId)) note(`the draft "${draftId}" was not found`);

  // 2. Field-by-field comparison, exactly like verify-migration.ts.
  const raw = await client.fetch<Record<string, unknown> | null>(DRAFT_QUERY, { id: draftId });
  if (!raw) {
    note(`could not fetch "${draftId}" for comparison`);
  } else {
    const remote = mapProject(raw);
    const a = normal({ ...local, theme: local.theme ?? "dark", seo: local.seo ? { title: local.seo.title, description: local.seo.description } : undefined }) as Record<string, unknown>;
    const b = normal({ ...remote, seo: remote.seo ? { title: remote.seo.title, description: remote.seo.description } : undefined }) as Record<string, unknown>;
    const wrong: string[] = [];
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) if (stable(a[k]) !== stable(b[k])) wrong.push(k);
    for (const w of wrong) note(`field "${w}" differs from local`);
    console.log(wrong.length ? `Field comparison: DIFFERS (${wrong.join(", ")})` : "Field comparison: identical to local for every field.");

    // 3. Images: count, alt text, and that every URL actually resolves.
    const imgs = collectImages(remote);
    const expected = collectImages(local).length;
    console.log(`Images — expected ${expected}, found in Sanity ${imgs.length}.`);
    if (imgs.length !== expected) note(`image count ${imgs.length} in Sanity vs ${expected} local`);
    for (const i of imgs) if (!i.alt) note(`image without alt text: ${i.src.split("/").pop()}`);

    let ok = 0;
    for (const i of imgs) {
      const res = await fetch(i.src, { method: "HEAD" });
      if (res.ok) ok += 1;
      else note(`broken image (${res.status}): ${i.src}`);
    }
    console.log(`Image URLs resolving: ${ok}/${imgs.length}.`);

    // 4. Required fields and the self-initiated disclaimer.
    for (const f of ["title", "summary", "pillar", "cover"] as const) if (!remote[f]) note(`empty required field "${f}"`);
    if (remote.projectType === "self-initiated" && !remote.disclaimer) note("self-initiated project without disclaimer");
    if (remote.disclaimer !== local.disclaimer) note("disclaimer text differs from the approved local wording");
    if (!remote.seo?.title || !remote.seo?.description) note("SEO title or description missing");
  }

  // 5. /work filter counts: what they will be once this one document is also published,
  // computed the same way WorkGrid.tsx does (every category shared by more than one project).
  const published = caseStudies.filter((p) => p.pillar === "branding-design");
  const withInsignia = [...published]; // Insignia is already in the local array (published === true for the others once Insignia itself publishes).
  const counts = new Map<string, number>();
  for (const p of withInsignia) for (const c of p.categories) if (c !== "Brand Identity") counts.set(c, (counts.get(c) ?? 0) + 1);
  console.log(`\n/work filters once Insignia is published (branding-design, ${withInsignia.length} projects):`);
  console.log(`  All work (${withInsignia.length})`);
  for (const [c, n] of counts) if (n > 1) console.log(`  ${c} (${n})`);

  console.log(problems.length ? `\nPROBLEMS (${problems.length}):\n- ${problems.join("\n- ")}` : "\nNo problems found.");
  if (problems.length) process.exitCode = 1;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
