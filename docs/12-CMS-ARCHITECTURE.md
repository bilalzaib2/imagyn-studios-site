# 12 — CMS Architecture (Sanity-ready)

> Status: `[PROPOSED]` — architecture built and in use. Sanity Phase 1 (foundation: Studio at `/studio-cms` and schemas) exists on branch `sanity/phase-1`; the website still reads `src/lib/case-studies.ts`, and no content has been migrated.
> Written 2026-11-14 (D-040). Read with [11 — Design Specification](11-DESIGN-SPECIFICATION.md) §9.

## 1. The business requirement

After launch the owner must be able to **add, edit, reorder, publish and unpublish** portfolio
projects without touching source code. Preferred CMS: **Sanity**.

Nothing was installed. Instead the frontend was built so that connecting Sanity later is a
data-source swap, not a redesign.

## 2. The one rule that makes this work

**No component imports project data directly.** Everything reads through
[`src/lib/projects.ts`](../src/lib/projects.ts):

| Function | Returns |
|---|---|
| `getAllProjects()` | published projects, sorted by `order` |
| `getProject(slug)` | one project |
| `getFeaturedProjects()` | homepage selection, sorted by `featuredOrder` |
| `getRelatedProjects(slug, n)` | explicit `relatedSlugs`, else adjacency |
| `getNextProject(slug)` | next-project navigation |
| `getProjectCards()` | adapter to the older `Project` shape used by `/work`'s grid |

Today these read the array in `src/lib/case-studies.ts`. **With Sanity, only this file changes.**
Pages, blocks, cards and the sitemap keep working untouched.

Draft filtering also lives here, so `status: "draft"` already behaves correctly: a draft is absent
from `/work`, from `generateStaticParams` and from `sitemap.xml`.

## 3. Content model

Defined in [`src/types/content.ts`](../src/types/content.ts). It maps one-to-one onto Sanity:

| App type | Sanity |
|---|---|
| `CaseStudy` | document type `project` |
| `CaseStudyBlock[]` | `array` of block objects — drag-to-reorder in Studio |
| `ImageRef` | `image` asset; `focal` → **hotspot**; `alt`/`caption` as fields |
| `status` | `string` with `list: ["draft","published"]`, or Sanity's native draft/publish |
| `featured` / `featuredOrder` | `boolean` + `number` |
| `order` | `number` (or an `orderRank` plugin for drag-sorting) |
| `categories` | `array` of `string`, or references to a `category` document |
| `seo` | object: `title`, `description`, `ogImage` |

### Block types (the flexible editorial system)

Not a fixed gallery — an ordered array of:

| Block | Fields |
|---|---|
| `media` | `layout: bleed \| full \| inset`, `align`, `width: half \| two-thirds \| full`, `image` |
| `mediaPair` | `ratio: 50-50 \| 60-40 \| 40-60`, two images |
| `screens` | `domain`, `images[]` — real website captures in a browser frame |
| `palette` | `note`, `swatches[{ name, hex }]` |
| `quote` | `text`, `attribution` |
| `text` | `heading`, `body` |
| `video` | `src`, `poster`, `caption` |

Rendering is a single registry in
[`BlockRenderer`](../src/components/case-study/BlockRenderer.tsx). **Adding a block type is one new
component plus one `case`** — the page never learns what blocks exist. The `switch` has a `never`
exhaustiveness guard, so a new block type fails the build rather than silently rendering nothing.

## 4. Steps to connect Sanity later

1. `npm i next-sanity @sanity/image-url` (two dependencies; justify in the PR per CLAUDE.md §10).
2. Create a **new, separate** Sanity project. CLAUDE.md §7: it must not touch the Imagyn Reviews
   dataset, project or environment variables.
3. Add `SANITY_PROJECT_ID`, `SANITY_DATASET`, `SANITY_API_READ_TOKEN` to `.env.local` and Vercel.
   **The owner creates the account and keys** — CLAUDE.md §8 forbids Claude creating either.
4. Write `sanity/schemas/project.ts` mirroring §3 above.
5. Reimplement the six functions in `src/lib/projects.ts` as GROQ queries. Example:
   ```groq
   *[_type == "project" && status == "published"] | order(order asc)
   ```
6. Map Sanity image assets to `ImageRef` (`@sanity/image-url` for `src`; hotspot → `focal`).
7. Migrate `src/lib/case-studies.ts` into the dataset once, then delete that file.
8. Add `revalidateTag`/webhook revalidation so publishing updates the live site.

**No component, page or block changes in any of these steps.**

## 5. What is deliberately not built

- No custom admin dashboard. Sanity Studio is the admin.
- No fake CMS behaviour — `status`, `order` and `featured` are real and already enforced in code.
- No live CMS connection, per instruction.

## 6. Phase 1 foundation (branch `sanity/phase-1`, 2026-11-14)

- Packages: `sanity`, `next-sanity`, `@sanity/vision`, `styled-components` (Studio's required peer).
- Studio is embedded at `/studio-cms` (`src/app/studio-cms/[[...tool]]/page.tsx`, `sanity.config.ts`). It renders without the
  site header and footer (`SiteChrome`), is disallowed in `robots.txt`, and shows an explanatory notice instead of failing the
  build when the Sanity variables are absent.
- Schemas live in `sanity/schemaTypes/`: `project` (mirrors `CaseStudy`), `richImage` (alt, caption, fit; hotspot replaces `focal`),
  `seo`, `detailRow`, and the thirteen block types, including nested `stageBlock`.
- Environment: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION` (public identifiers;
  see `.env.example`). No token is needed until draft preview.
- Not done, by design: content migration, `src/lib/projects.ts` reading from Sanity, revalidation webhooks, and any deployment.

## 7. Phase 2: content, preview and publishing (branch `sanity/phase-1`, 2026-11-15)

- **Content:** 28 documents in the `development` dataset: 13 projects (6 branding, 6 Shopify, Imagyn Reviews' project record),
  1 separate `product` (Imagyn Reviews, not a client project), 3 services, site settings, and the Home, Services, Studio, Work,
  Shopify work, Contact and four legal pages. 57 image assets, all referenced.
- **Non-destructive:** `scripts/migrate-content.ts` only creates documents that do not exist (replacing needs `MIGRATE_REPLACE=1`
  and overwrites Studio edits). `scripts/migrate-additions.ts` creates new documents and fills only empty fields.
  `scripts/verify-migration.ts` and `scripts/audit-cms.ts` are read-only checks.
- **Reading:** `CONTENT_SOURCE=sanity` switches the site to Sanity; unset (production) it uses the local files. Every field falls back
  to local content if Sanity is empty or unreachable (8 s timeout), a Sanity project missing fields is completed from its local twin
  (a self-initiated project always keeps its disclaimer), and fewer than half the expected projects means local content is used.
- **Draft preview:** Studio's Presentation tool opens the site in draft mode through `/api/draft-mode/enable`, which only accepts a link signed
  by Studio. Public visitors never see drafts.
- **Publishing:** `/api/revalidate` verifies Sanity's HMAC signature (`SANITY_REVALIDATE_SECRET`), rejects stale, duplicate, oversized
  and unknown-type requests, and expires only the cache tag of the changed document type. It is inactive (404) until the secret is set.
  Not configured in Sanity or on Vercel yet.

## 8. Staging state (2026-11-15)

- `production` dataset populated from `development` (28 documents, 57 assets, verified identical). Vercel variables set for Production (`production` dataset) and Preview (`development`). A Preview deployment reads Sanity and `/api/revalidate` verifies signatures. Sanity-to-Vercel delivery, the production webhook and CORS for the production domain are still open: see the handover, section 11.
