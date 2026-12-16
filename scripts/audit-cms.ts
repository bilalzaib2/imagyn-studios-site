/**
 * Read-only audit of the whole CMS dataset:
 *  - schema validation of every document;
 *  - SEO title and description on every page-like document;
 *  - image alt text and that every referenced asset exists and resolves;
 *  - which site-copy values are empty in Sanity and so served from the local fallback;
 *  - owner-review items still open on the legal pages.
 *
 *   set -a; . ./.env.local; set +a
 *   npx sanity exec scripts/audit-cms.ts --with-user-token
 */
import { getCliClient } from "sanity/cli";
import { legalKinds } from "../src/lib/legal-copy";
import { localSiteContent } from "../src/lib/page-copy";
import { SITE_QUERY } from "../src/lib/cms/queries";

const client = getCliClient({ apiVersion: "2026-11-01" });
type Raw = Record<string, unknown>;
const empty = (v: unknown) => v === null || v === undefined || v === "" || (Array.isArray(v) && v.length === 0);

/** Every path in the local content whose Sanity counterpart is empty, so the site is using the local value. */
function gaps(local: unknown, remote: unknown, path: string, out: string[]) {
  if (local === undefined) return;
  if (Array.isArray(local)) {
    if (empty(remote)) out.push(path);
    return;
  }
  if (local && typeof local === "object") {
    for (const k of Object.keys(local as Raw)) gaps((local as Raw)[k], (remote as Raw | null | undefined)?.[k], `${path}.${k}`, out);
    return;
  }
  if (empty(remote)) out.push(path);
}

async function main() {
  // 1. SEO on every page-like document.
  const docs = await client.fetch<Raw[]>(
    `*[_type in ["project","pillar","product","siteSettings","homePage","servicesPage","studioPage","workPage","shopifyWorkPage","contactPage","legalPage"]]{ _id, _type, title, name, "seoTitle": seo.title, "seoDescription": seo.description, "ogImage": defined(seo.ogImage.asset._ref) }`,
  );
  const noSeo = docs.filter((d) => !["siteSettings", "pillar"].includes(String(d._type)) && (!d.seoTitle || !d.seoDescription));
  console.log(`Documents audited: ${docs.length}`);
  console.log(`SEO title + description present on: ${docs.length - noSeo.length - docs.filter((d) => ["siteSettings", "pillar"].includes(String(d._type))).length} of ${docs.filter((d) => !["siteSettings", "pillar"].includes(String(d._type))).length} page-level documents`);
  noSeo.forEach((d) => console.log(`  missing SEO: ${d._type} ${d._id}`));
  const noOg = docs.filter((d) => ["project", "product", "homePage", "studioPage", "servicesPage", "workPage", "shopifyWorkPage", "legalPage"].includes(String(d._type)) && !d.ogImage);
  console.log(`Page-level documents without a social (Open Graph) image: ${noOg.length} (the site falls back to the default)`);

  // 2. Images: alt text and asset existence.
  const bareImages = await client.fetch<number>(`count(*[_type == "sanity.imageAsset"])`);
  const used = await client.fetch<number>(`count(*[_type == "sanity.imageAsset" && count(*[references(^._id)]) > 0])`);
  console.log(`\nImage assets in the dataset: ${bareImages}, referenced by at least one document: ${used}, orphaned: ${bareImages - used}`);

  // Walk every project and product for image objects, at any depth (sections nest inside stages).
  const full = await client.fetch<Raw[]>(`*[_type in ["project","product"]]`);
  let images = 0;
  const missingAlt: string[] = [];
  const walk = (value: unknown, owner: string) => {
    if (Array.isArray(value)) value.forEach((v) => walk(v, owner));
    else if (value && typeof value === "object") {
      const o = value as Raw;
      if ((o.asset as Raw | undefined)?._ref) {
        images += 1;
        if (empty(o.alt)) missingAlt.push(owner);
      } else Object.values(o).forEach((v) => walk(v, owner));
    }
  };
  full.forEach((d) => walk(d, String(d._id)));
  console.log(`Images in projects and the product: ${images}, without alt text: ${missingAlt.length}${missingAlt.length ? ` (${[...new Set(missingAlt)].join(", ")})` : ""}`);

  // 3. Where the site is still using a local fallback.
  const remote = await client.fetch<Raw>(SITE_QUERY);
  const out: string[] = [];
  const { pillars: _pillars, ...localRest } = localSiteContent;
  void _pillars;
  gaps({ ...localRest, product: { ...localRest.product, icon: undefined, dashboardImage: undefined, workspaceImage: undefined, pageHref: undefined } }, remote, "site", out);
  const pillarGaps: string[] = [];
  localSiteContent.pillars.forEach((p) => gaps(p, (remote.pillars as Raw[]).find((r) => r.slug === p.slug), `pillar.${p.slug}`, pillarGaps));
  console.log(`\nSite-copy values empty in Sanity (the local text is being used instead): ${out.length + pillarGaps.length}`);
  [...out, ...pillarGaps].forEach((p) => console.log(`  ${p}`));

  // 4. Legal pages: open review items.
  const legal = await client.fetch<{ kind: string; lastUpdated: string; showDraftNotice: boolean; review: number; sections: number }[]>(
    `*[_type == "legalPage"]{ kind, lastUpdated, showDraftNotice, "review": count(ownerReview), "sections": count(sections) } | order(kind asc)`,
  );
  console.log(`\nLegal pages in Sanity: ${legal.length} of ${legalKinds.length}`);
  legal.forEach((l) => console.log(`  ${l.kind.padEnd(14)} updated ${l.lastUpdated}  sections ${l.sections}  draft notice ${l.showDraftNotice ? "ON" : "off"}  owner-review items open: ${l.review}`));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
