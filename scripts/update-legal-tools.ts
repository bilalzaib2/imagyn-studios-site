/**
 * Replaces the Privacy Policy and Cookie Policy text in Sanity with the
 * revised local copy (enquiry form via Resend, Google Analytics 4, Meta
 * Pixel). Only `lastUpdated`, `sections` and `ownerReview` change; titles,
 * summaries, notices and SEO are left as they are.
 *
 * Unlike the other migration scripts this overwrites, so it is guarded:
 *  - it does nothing without APPLY=1 (a dry run lists what would change);
 *  - it refuses a document whose sections were edited in Studio since the
 *    original migration, or that has an unpublished draft, so no editor's
 *    work is lost;
 *  - it saves the current documents to scripts/backups/ before writing.
 *
 * Run only with the owner's approval:
 *   set -a; . ./.env.local; set +a
 *   NEXT_PUBLIC_SANITY_DATASET=production npx sanity exec scripts/update-legal-tools.ts --with-user-token            # dry run
 *   NEXT_PUBLIC_SANITY_DATASET=production APPLY=1 npx sanity exec scripts/update-legal-tools.ts --with-user-token    # write
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { getCliClient } from "sanity/cli";
import { localLegalPage } from "../src/lib/legal-copy";
import type { LegalKind } from "../src/types/legal";

const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
if (dataset !== "development" && dataset !== "production") throw new Error(`Unknown dataset "${dataset}".`);
const apply = process.env.APPLY === "1";
const client = getCliClient({ apiVersion: "2026-11-01" }).withConfig({ dataset });

/** The section headings of the 2026-11-15 migration. A document that no longer has exactly these was edited in Studio. */
const ORIGINAL_HEADINGS: Record<"privacy" | "cookies", string[]> = {
  privacy: [
    "Who we are",
    "What this website collects",
    "The enquiry form",
    "Why we use information",
    "Hosting and service providers",
    "Links to other websites",
    "How long we keep information",
    "Your choices and rights",
    "Children",
    "Changes to this policy",
  ],
  cookies: [
    "What we mean by cookies",
    "What this website uses today",
    "Categories",
    "If we add analytics or marketing tools",
    "Changing your mind",
    "Changes to this policy",
  ],
};

type Doc = { _id: string; _rev: string; lastUpdated?: string; sections?: { heading?: string }[] };

async function main() {
  const backup: Doc[] = [];
  const tx = client.transaction();
  let ready = 0;

  for (const kind of ["privacy", "cookies"] as const satisfies readonly LegalKind[]) {
    const id = `legalPage-${kind}`;
    const [doc, draft] = await Promise.all([client.getDocument<Doc>(id), client.getDocument<Doc>(`drafts.${id}`)]);
    if (!doc) {
      console.log(`${id}: not found, skipped`);
      continue;
    }
    if (draft) {
      console.log(`${id}: has an unpublished draft in Studio, skipped. Publish or discard it first.`);
      continue;
    }
    const headings = (doc.sections ?? []).map((s) => s.heading ?? "");
    if (JSON.stringify(headings) !== JSON.stringify(ORIGINAL_HEADINGS[kind])) {
      console.log(`${id}: sections were edited in Studio since the migration, skipped. Apply the new text by hand.`);
      continue;
    }

    const local = localLegalPage(kind);
    backup.push(doc);
    ready += 1;
    console.log(`${id}: lastUpdated ${doc.lastUpdated} -> ${local.lastUpdated}; ${headings.length} -> ${local.sections.length} sections`);
    tx.patch(id, (p) =>
      p.ifRevisionId(doc._rev).set({
        lastUpdated: local.lastUpdated,
        sections: local.sections.map((s, i) => ({
          _type: "legalSection",
          _key: `s${i}`,
          heading: s.heading,
          paragraphs: s.paragraphs,
          ...(s.bullets ? { bullets: s.bullets } : {}),
        })),
        ownerReview: local.ownerReview,
      }),
    );
  }

  if (!apply) {
    console.log(`Dry run on "${dataset}": ${ready} document(s) would be updated. Set APPLY=1 to write.`);
    return;
  }
  if (ready === 0) return;

  mkdirSync("scripts/backups", { recursive: true });
  const file = `scripts/backups/legal-${dataset}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
  writeFileSync(file, JSON.stringify(backup, null, 2));
  console.log(`Backup written to ${file}`);
  await tx.commit();
  console.log(`Updated ${ready} document(s) in "${dataset}".`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
