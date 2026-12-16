/**
 * Additive content migration for the pages and labels that used to be
 * hard-coded. It never replaces anything:
 *
 *  - new documents are created only if they do not exist (createIfNotExists);
 *  - fields added to existing documents are set only if still empty
 *    (setIfMissing), so an edit made in Studio is never overwritten.
 *
 * Safe to run repeatedly.
 *
 *   set -a; . ./.env.local; set +a
 *   npx sanity exec scripts/migrate-additions.ts --with-user-token
 */
import { getCliClient } from "sanity/cli";
import { legalPages } from "../src/lib/legal-copy";
import { localSiteContent as c } from "../src/lib/page-copy";

const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
if (dataset !== "development") throw new Error(`Refusing to write to dataset "${dataset}". Only "development" is allowed.`);

const client = getCliClient({ apiVersion: "2026-11-01" });

type Json = Record<string, unknown>;
const key = (p: string, i: number) => `${p}${i}`;
const links = (items: { label: string; href: string }[]) => items.map((it, i) => ({ _type: "navLink", _key: key("l", i), ...it }));
const seo = (s: { title?: string; description?: string }) => ({ _type: "seo", title: s.title, description: s.description });
const strip = (d: Json) => JSON.parse(JSON.stringify(d)) as Json & { _id: string; _type: string };

async function main() {
  const tx = client.transaction();
  const created: string[] = [];
  const filled: string[] = [];

  const newDocs: Json[] = [
    { _id: "workPage", _type: "workPage", ...c.work, seo: seo(c.work.seo) },
    { _id: "shopifyWorkPage", _type: "shopifyWorkPage", ...c.shopifyWork, seo: seo(c.shopifyWork.seo) },
    { _id: "contactPage", _type: "contactPage", ...c.contact, seo: seo(c.contact.seo) },
    ...legalPages.map((p) => ({
      _id: `legalPage-${p.kind}`,
      _type: "legalPage",
      kind: p.kind,
      slug: { _type: "slug", current: p.kind },
      title: p.title,
      summary: p.summary,
      lastUpdated: p.lastUpdated,
      showDraftNotice: p.showDraftNotice,
      draftNotice: p.draftNotice,
      sections: p.sections.map((s, i) => ({
        _type: "legalSection",
        _key: key("s", i),
        heading: s.heading,
        paragraphs: s.paragraphs,
        bullets: s.bullets,
      })),
      ownerReview: p.ownerReview,
      seo: seo(p.seo),
    })),
  ];
  for (const d of newDocs.map(strip)) {
    tx.createIfNotExists(d);
    created.push(d._id);
  }

  const { site, home, services, product } = c;
  const missing: [string, Json][] = [
    [
      "siteSettings",
      {
        footerPagesHeading: site.footerPagesHeading,
        footerServicesHeading: site.footerServicesHeading,
        footerCopyright: site.footerCopyright,
        legalHeading: site.legalHeading,
        legalLinks: links(site.legalLinks),
        cookiePreferencesLabel: site.cookiePreferencesLabel,
      },
    ],
    ["homePage", { pillarLinkPrefix: home.pillarLinkPrefix }],
    [
      "servicesPage",
      {
        learnMoreLabel: services.learnMoreLabel,
        shopifyWorkLinkLabel: services.shopifyWorkLinkLabel,
        backLabel: services.backLabel,
        relatedWorkSuffix: services.relatedWorkSuffix,
        seeAllWorkLabel: services.seeAllWorkLabel,
        seeAllShopifyLabel: services.seeAllShopifyLabel,
        processLabel: services.processLabel,
        processHeading: services.processHeading,
        pillarCtaTemplate: services.pillarCtaTemplate,
        pillarCtaButtonLabel: services.pillarCtaButtonLabel,
      },
    ],
    [
      `product-${product.slug}`,
      {
        backLabel: product.backLabel,
        ownershipNote: product.ownershipNote,
        capabilitiesHeading: product.capabilitiesHeading,
        menuOwnershipLabel: product.menuOwnershipLabel,
        menuPageLabel: product.menuPageLabel,
      },
    ],
  ];
  for (const [id, fields] of missing) {
    tx.patch(id, (p) => p.setIfMissing(JSON.parse(JSON.stringify(fields)) as Json));
    filled.push(id);
  }

  await tx.commit();
  console.log(`New documents (created only if missing): ${created.join(", ")}`);
  console.log(`Existing documents (empty fields filled only): ${filled.join(", ")}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
