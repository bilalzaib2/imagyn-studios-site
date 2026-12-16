/**
 * Publishes the Insignia draft in PRODUCTION: moves "drafts.project-insignia"
 * to "project-insignia" in one transaction, exactly what Studio's own
 * Publish button does. Refuses if already published, or if no draft exists.
 *
 * NOT RUN YET. Requires its own explicit approval, separate from running
 * migrate-insignia-production.ts — publishing is what makes it go live.
 *
 *   set -a; . ./.env.local; set +a
 *   NEXT_PUBLIC_SANITY_DATASET=production npx sanity exec scripts/publish-insignia-production.ts --with-user-token
 *
 * No redeploy is needed for this to appear on www.imagyn.co: the existing
 * production webhook (j5WpZu9IS10RPeXx -> /api/revalidate) fires on publish
 * and revalidates every page tagged "project" (home, /work, the pillar
 * service pages, and the new /work/insignia route itself, rendered
 * on-demand since dynamicParams defaults to true).
 */
import { getCliClient } from "sanity/cli";

const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
if (dataset !== "production") {
  throw new Error(`This script only runs against "production" (got "${dataset}"). Set NEXT_PUBLIC_SANITY_DATASET=production explicitly — it is never inferred.`);
}

const client = getCliClient({ apiVersion: "2026-11-01" }).withConfig({ perspective: "raw" });

const SLUG = "insignia";
const publishedId = `project-${SLUG}`;
const draftId = `drafts.${publishedId}`;

type Json = Record<string, unknown>;

async function main() {
  const existingPublished = await client.fetch<Json | null>(`*[_id == $id][0]`, { id: publishedId });
  if (existingPublished) {
    throw new Error(`"${publishedId}" is already published in production. Refusing to overwrite.`);
  }

  const draft = await client.fetch<Json | null>(`*[_id == $id][0]`, { id: draftId });
  if (!draft) {
    throw new Error(`No draft found at "${draftId}" in production. Run migrate-insignia-production.ts first.`);
  }

  const toPublish: Json & { _id: string; _type: string } = { ...draft, _id: publishedId, _type: "project" };
  delete toPublish._rev;

  await client.transaction().createOrReplace(toPublish).delete(draftId).commit();
  console.log(`Published "${publishedId}" in production. It will appear on www.imagyn.co within seconds via the existing revalidation webhook — no redeploy needed.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
