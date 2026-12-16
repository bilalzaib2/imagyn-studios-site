/**
 * Publishes the Insignia draft created by migrate-insignia.ts: moves
 * "drafts.project-insignia" to "project-insignia" in one transaction
 * (createOrReplace the published id, delete the draft), exactly what
 * Sanity Studio's own Publish button does. Refuses to run if a published
 * document already exists (never overwrites), or if no draft is found.
 *
 *   set -a; . ./.env.local; set +a
 *   npx sanity exec scripts/publish-insignia.ts --with-user-token
 */
import { getCliClient } from "sanity/cli";

const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
if (dataset !== "development") {
  throw new Error(`Refusing to write into dataset "${dataset}". Only "development" is allowed.`);
}

const client = getCliClient({ apiVersion: "2026-11-01" }).withConfig({ perspective: "raw" });

const SLUG = "insignia";
const publishedId = `project-${SLUG}`;
const draftId = `drafts.${publishedId}`;

type Json = Record<string, unknown>;

async function main() {
  const existingPublished = await client.fetch<Json | null>(`*[_id == $id][0]`, { id: publishedId });
  if (existingPublished) {
    throw new Error(`"${publishedId}" is already published. Refusing to overwrite an existing published document.`);
  }

  const draft = await client.fetch<Json | null>(`*[_id == $id][0]`, { id: draftId });
  if (!draft) {
    throw new Error(`No draft found at "${draftId}". Nothing to publish.`);
  }

  const toPublish: Json & { _id: string; _type: string } = { ...draft, _id: publishedId, _type: "project" };
  delete toPublish._rev; // let Sanity assign a fresh revision on the published document

  await client.transaction().createOrReplace(toPublish).delete(draftId).commit();

  console.log(`Published "${publishedId}". The draft "${draftId}" no longer exists.`);
  console.log(`It will now appear on the site the next time CMS data is fetched: immediately under draft preview, and on the live (published) perspective within CMS_REVALIDATE_SECONDS, or sooner if the Sanity webhook fires.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
