# IMAGYN Studios Website — Session Handover

**Date:** 2026-11-05
**Repository:** `/Users/bilalzaib/IMAGYN.CO_WEBSITE`
**Remote:** `https://github.com/bilalzaib2/imagyn-studios-site.git` (public)
**Site:** imagyn.co — the IMAGYN Studios **agency** website

> **Scope.** This document covers the agency website only. The Imagyn Reviews Shopify app is a
> separate project at `/Users/bilalzaib/Code/imagyn-reviews` with its own handover. A third
> codebase, `/Users/bilalzaib/Code/imagyn-website`, is the Imagyn *Reviews* marketing site
> (Next.js 16) and is **not** this project. Keep all three separate.

---

## 1. Honest statement of this session's work

**No work was done on this project in this session.** The session was spent entirely on the
Imagyn Reviews app. This handover exists so that tomorrow's session can resume accurately, and
it records only what was **verified by inspecting the repository today** — nothing is invented
and no progress is claimed.

---

## 2. Verified current state

| Item | State |
|---|---|
| Phase | **Phase 1 of 10 — Strategy & Discovery, in progress** |
| Code | **None.** No `package.json`, no Next.js app, no `src/`, no `app/` |
| Content | 12 documents in `/docs`, 1,187 lines total, plus `CLAUDE.md` and `README.md` |
| Git | Branch `main` with **zero commits**. Everything is untracked |
| Remote | Configured, nothing pushed |
| Deployment | **None.** Nothing on Vercel, no domain wired |
| Untracked | `.gitignore`, `CLAUDE.md`, `README.md`, `docs/` |

This is a documentation-and-strategy repository at present. That is the correct state for
Phase 1; the roadmap deliberately gates development behind strategy approval.

---

## 3. Architecture and stack

From `docs/08-TECHNICAL-ARCHITECTURE.md`. The project's own `[CONFIRMED]` / `[PROPOSED]` /
`[PENDING]` tagging is preserved below — do not treat a proposal as decided.

**Confirmed:**

| Layer | Choice |
|---|---|
| Framework | Next.js, App Router, React Server Components by default |
| Language | TypeScript, strict mode |
| Styling | Tailwind CSS, design tokens as CSS custom properties |
| CMS | Sanity |
| Hosting | Vercel |
| Source control | GitHub, `bilalzaib2/imagyn-studios-site` |

**Proposed, not decided:** pnpm, Node LTS pinned at Phase 7, ESLint + Prettier, Playwright with
visual snapshots, axe, Lighthouse CI.

**Architecture intent:** static pages by default, revalidated on demand via a Sanity webhook
with tag-based invalidation. Draft Mode plus Sanity visual editing for previewing unpublished
case studies. Sanity TypeGen for type-safe content access. Sanity's image pipeline through
`next/image` with LQIP placeholders.

**Pending technical decisions:** video hosting (Sanity assets vs Mux vs self-hosted CDN),
embedded vs separately hosted Sanity Studio, motion library (GSAP vs Motion) and smooth
scrolling, form delivery, analytics and consent.

---

## 4. Design direction

Premium international creative studio. Design-first, Apple-level polish, sophisticated
typography, exceptional visual quality.

The project's documented process is deliberate and sequential: **research → creative direction →
design → development**, with no phase starting before the previous gate is approved by the
owner. `docs/06-CREATIVE-DIRECTION.md` and `docs/07-DESIGN-REFERENCES.md` hold the creative
work; Phase 3 calls for first-hand reference research producing *principles, not templates*,
including an explicit anti-reference list.

Typeface licensing budget is an open decision, with options and costs to be presented in
Phase 4.

---

## 5. Core pillars

Resolved by owner decision **D-015**: exactly **three** strategic pillars, no fourth.

1. **Branding & Design**
2. **Shopify & Digital Commerce**
3. **AI & Digital Products**

**Imagyn Reviews is a flagship product within Pillar C, not a separate pillar** — but it must
receive major strategic visibility and prominence on par with Pillars A and B, across the
homepage and the wider site. Decision **D-OPEN-12** leans toward a direct primary-nav link, with
`/products` redirecting until a second product exists.

---

## 6. Portfolio, case studies and lead generation

Covered by `docs/09-CMS-AND-PORTFOLIO-STRUCTURE.md` and gated at Phase 2.

- Portfolio intake comes from owner-supplied material; the stated preference is **fewer, deeper
  case studies**, ideally at least one per pillar.
- Phase 2's gate requires the owner to approve the launch shortlist, client permissions, and
  which services will be presented publicly.
- Lead generation is the website's second stated job after international positioning. Enquiry
  form budget bands are an open decision (D-OPEN-05).
- Services marked `[CONFIRM]` in `docs/04` must be confirmed individually — the guidance is to
  confirm only what the studio wants to be judged on.

**Publishing constraint worth respecting:** the repository is public, and several business facts
(founding story, founder bio, team structure, location) are unconfirmed. Nothing in that
category should be written into the site or pushed until the owner confirms it.

---

## 7. Vercel, domain and deployment

| Item | Status |
|---|---|
| Hosting platform | Vercel, confirmed as the choice |
| Vercel plan | **Open decision** (D-OPEN-16). Pro likely needed for commercial use |
| Domain | imagyn.co. Not wired to this project |
| Existing imagyn.co site | **Open decision** (D-OPEN-15). Platform, hosting and redirect URL list still needed, required before Phase 9 |
| Deployed environments | None. No preview, no production |

No purchase of any paid service is to be made without owner approval, with costs shown.

---

## 8. Open decisions

Phase 1's gate (G1) requires D-OPEN-01 through D-OPEN-05 resolved. **D-OPEN-01 is resolved**
(see D-015 above). The rest remain open:

| ID | Decision needed |
|---|---|
| D-OPEN-02 | Keep the existing IMAGYN Studios identity or refresh it. A refresh extends the timeline. Decide before Phase 4 |
| D-OPEN-03 | Publishable business facts: founding story, founder bio and naming, team structure, location line |
| D-OPEN-04 | Imagyn Reviews: what it is, platform, stage, URL, publishable facts, relationship wording |
| D-OPEN-05 | Priority markets, engagement models, enquiry-form budget bands |
| D-OPEN-06 | Confirm each `[CONFIRM]` service and any exclusions |
| D-OPEN-07 | Portfolio candidates: include, exclude or anonymise each, and supply assets |
| D-OPEN-08 | Design workspace: Figma or Claude Design artifacts |
| D-OPEN-10 | Journal at launch? Careers or collaborators page? |
| D-OPEN-11 | British or American English, applied everywhere |
| D-OPEN-12 | Imagyn Reviews in primary nav vs a `/products` index |
| D-OPEN-13 | Typeface licensing budget |
| D-OPEN-14 | When Claude may commit or push. The repo is public, so unconfirmed personal and business details must be reviewed first |
| D-OPEN-15 | Existing imagyn.co platform, hosting, and redirect URLs |
| D-OPEN-16 | Vercel plan and other paid services |
| D-OPEN-17 | Motion library and smooth scrolling |
| D-OPEN-18 | Sanity Studio hosting, video hosting, form delivery, analytics and consent |

D-OPEN-09 is already answered: use `frontend-design` for now.

---

## 9. Remaining tasks and next steps

**Immediate, to clear Gate G1:**

1. Owner reviews `docs/01` through `docs/05`.
2. Owner resolves D-OPEN-02 through D-OPEN-05.
3. Confirm the positioning statement and the identity keep-vs-refresh decision.

**Then Phase 2, portfolio and capability audit:** inventory owner-supplied material, assess
asset quality, gap-analyse per pillar, confirm the services list, and confirm the publishable
Imagyn Reviews facts.

**Blockers, all owner-side:** every Gate G1 item above is a decision only the owner can make.
No engineering work is blocked by anything technical — development is gated by process, which is
intentional.

**Do not skip ahead to building.** The roadmap fixes the order research → creative direction →
design → development, and each gate needs explicit approval.

---

## 10. Resuming this project

```
cd /Users/bilalzaib/IMAGYN.CO_WEBSITE && claude
```

Then read, in this order:

1. `CLAUDE.md` in full — it is the master instruction file and names which docs to read per task.
2. `docs/00-INDEX.md`
3. `docs/10-PROJECT-ROADMAP.md` for the current phase and gate
4. `docs/DECISION-LOG.md` for what is settled and what is open

Respect the `[CONFIRMED]` / `[PROPOSED]` / `[PENDING]` / `[CONFIRM]` tags exactly. Do not commit
or push without resolving D-OPEN-14 first; the repository is public.

**Never mix this project with the Imagyn Reviews app** at
`/Users/bilalzaib/Code/imagyn-reviews`, or with the Reviews marketing site at
`/Users/bilalzaib/Code/imagyn-website`.

---

# 11. Update, 2026-11-15 — production-readiness and staging (read this first)

> Sections 1 to 10 above describe the Phase 1 state and are out of date. The project is now in
> implementation (D-023). This section supersedes them. See also D-044 in the decision log,
> [doc 12](12-CMS-ARCHITECTURE.md) and [doc 13](13-LEGAL-AND-CONSENT.md).

## 11.1 Git state
- Branch `sanity/phase-1`. Last commit `dda62c9` ("Local checkpoint: IMAGYN Studios website baseline").
- **Nothing from this work is committed or pushed.** About 66 uncommitted items: 42 modified, 24 new
  (`sanity/`, `scripts/`, `sanity.config.ts`, `sanity.cli.ts`, `src/app/api`, `studio-cms`, `cookies`,
  `accessibility`, `src/components/consent` and `legal`, `src/lib/cms` plus consent and legal files,
  `.env.example`, `.vercelignore`, `docs/13-LEGAL-AND-CONSENT.md`).
- `.env.local` is git-ignored. No secret was found in any tracked or untracked file.
- A checkpoint commit was proposed and is **awaiting the owner's approval**. No push is approved.

## 11.2 Completed this session
- **Contact form:** it had no backend and showed a false "Thank you". It now opens the visitor's email app,
  prefilled to `hello@imagyn.co`, and says nothing is sent until they send it. `thanksHeading` and
  `thanksBody` are deprecated and read-only in Studio (the Sanity text still says contact details are
  unpublished, and is no longer displayed). Not clicked in a browser (it would launch a mail client).
- **Cookie consent:** removed the `NEXT_PUBLIC_CONSENT_BANNER=always` switch. The banner shows only when a
  GA4 or Meta Pixel ID is configured. Tested in a browser with dummy IDs: nothing loads before consent;
  Accept all loads both; withdrawal disables GA and revokes the Pixel; choices persist across pages.
- **Indexing:** `X-Robots-Tag: noindex, nofollow` on `/api/*` and `/studio-cms/*` (`next.config.ts`).
- **Sanity production dataset populated:** `development` (private) exported and imported into `production`
  (public) without `--replace` or `--missing`. Verified identical: 28 documents, 57 assets, same IDs, no
  content differences, no broken references. `development` was only read. **Do not re-run the import.**
- **Vercel `imagyn-studios-site`:** environment variables set (values never printed; secrets sensitive).
  Production: dataset `production`. Preview: dataset `development`. Both: `CONTENT_SOURCE=sanity`,
  project ID, API version, read token, and a separate freshly generated `SANITY_REVALIDATE_SECRET` each.
  The two secrets were saved in the Claude scratchpad (`secret-prod`, `secret-preview`) and may be lost;
  if so, generate new ones and update both Vercel and the Sanity webhook.
- **Preview deployed** (not production): `https://imagyn-studios-site-p1z8k2um5-imagyn.vercel.app`, Ready,
  behind Vercel login. 17 routes return 200; `/work/group-three` redirects to `/work/g3it`. It reads Sanity
  (`development` dataset images). `/api/revalidate` tested with signed requests via `vercel curl`:
  valid 200, wrong signature 401, unsupported type 400.
- **Checks:** TypeScript clean; ESLint clean on `src sanity scripts` (plain `npm run lint` also scans
  vendored `.agents/` and `.claude/` and fails: existing config, not this work); production build passes.

## 11.3 Sanity setup
- Project `wajaj1rf` ("Imagyn Studios", separate from Reviews), datasets `development` (private) and
  `production` (public). Studio embedded at `/studio-cms`. Schemas in `sanity/schemaTypes/`.
- Webhook: none exists yet. CORS origins: only `localhost:3000` and `localhost:3333`.
- **Editable in Sanity:** page copy, projects, services, site settings, the four legal pages.
- **Still hardcoded:** `/insights`; homepage `ScrollStatement`, `InkBand`, `ReviewsFeature`; `Approach`,
  `EngagementModel`, `PillarsGrid`, `PillarFeature`, `InsightsTeaser`; base data in `lib/content.ts` and
  `lib/projects.ts`; banner and preferences-dialog text. Do not claim the whole site is CMS-editable.

## 11.4 Vercel state
- Correct project: `imagyn-studios-site` (`.vercel/project.json`). `www.imagyn.co` is attached to it.
- `reviews.imagyn.co` belongs to `imagyn-website`: **do not touch**. The apex `imagyn.co` is attached to no
  project, and the domain's nameservers show a ✘ in the Vercel CLI (DNS not pointing at Vercel).
- No production deployment exists yet.

## 11.5 Outstanding blockers
1. Checkpoint commit and any push: owner approval.
2. Sanity-to-Vercel webhook delivery is **not verified**: Preview protection blocks Sanity. Needs the owner
   to approve a Protection Bypass for Automation secret (project security setting), used as a webhook header.
3. No production webhook yet; no CORS origin for the production domain (Studio will not work there).
4. Decide whether `production` stays public.
5. Production deployment and DNS: owner approval and action.
6. Draft legal wording needs owner or legal review (open items in doc 13 and each Sanity document).
7. GA4 and Meta Pixel IDs not set: no analytics, and no banner, until they are.

## 11.6 Next steps, in order
1. `cd /Users/bilalzaib/IMAGYN.CO_WEBSITE && claude`; read `CLAUDE.md`, this section, D-044.
2. Show the owner the file list (11.1); on approval make the checkpoint commit (attribution per session rules).
3. On approval of the bypass secret: add it to the project, create a temporary Sanity webhook on
   `development` pointing at the Preview `/api/revalidate` with the preview secret and the bypass header,
   edit one non-critical field, confirm the Preview updates, then delete the webhook and the test edit.
4. Re-run `npx tsc --noEmit`, `npx eslint src sanity scripts`, `npm run build`.
5. With explicit approval only: `vercel deploy --prod`; then create the production webhook (dataset
   `production`, types listed in `src/app/api/revalidate/route.ts`, production secret) and add the
   production origin to Sanity CORS with credentials.
6. Owner handles DNS for the apex `imagyn.co`. Never change DNS, or touch `imagyn-website`, without approval.
7. Never run `scripts/migrate-content.ts` with `MIGRATE_REPLACE=1`, and never re-import into `production`:
   both overwrite Studio edits.

---

# 12. Launch, 2026-11-16 (supersedes 11.4 to 11.6)

- **Live:** https://www.imagyn.co serves `dpl_4VS5DjcibRfNBZJK9LFmMpiqEgSs` (`imagyn-studios-site-9bjzrjhk8`), promoted from
  Preview `dpl_8m7j2zLCTnf1nCinr7UPqz6J3SbS`, built from local snapshot branch `snapshot/launch-2026-11-16` (`ef890c5`). Source
  files verified byte-identical between snapshot, Preview and Production. Previous production: `dpl_4cqeJoCEzk6i5uPNEH4uMN9pKxHT`.
- **Snapshots are local only** (`snapshot/preview-2026-11-16`, `snapshot/launch-2026-11-16`), created from a temporary index; the
  `sanity/phase-1` working tree is untouched and uncommitted. Clean build folder: `/Users/bilalzaib/imagyn-preview-snapshot`.
- **Domains:** apex `imagyn.co` 308 → `https://www.imagyn.co` (path and query kept); both certificates valid.
- **Sanity:** Production reads the `production` dataset. CORS origin `https://www.imagyn.co` (credentials) added. Webhook
  `j5WpZu9IS10RPeXx` → `https://www.imagyn.co/api/revalidate` (production dataset); live endpoint verified with a signed request.
- **Contact email: NOT working.** Resend returns `403 This API key is not authorized to send emails from imagyn.co` (logged by
  the sanitised diagnostic at 05:37:28 PKT). Preview 503s are expected: Preview has no Resend variables. Fix is in the Resend
  account (see the final report), then update `RESEND_API_KEY` in Vercel Production and redeploy the same snapshot.
- **Local, not deployed:** `src/lib/enquiry/send.ts` logs which email variables are missing (names only) when unconfigured.

## 13. SEO audit and GA4 events, 2026-11-16 (local only, not deployed)

- **Fixed:** case-study `CreativeWork` JSON-LD image was `https://www.imagyn.co` + an absolute Sanity URL (now `new URL(src, siteUrl)`), and its `creator` now references `#organization`. `/insights` (empty) is `noindex, follow` and out of the sitemap (27 URLs).
- **GA4 events** (`src/lib/analytics.ts`, sent only after analytics consent): `start_project_click` (links tagged `data-analytics="start_project"`: header CTAs and any `Button` to `/contact`), `email_click`, `phone_click`, `whatsapp_click` (no WhatsApp link exists yet), `contact_form_start`, and `generate_lead` (only after the server confirms the send; params `form_name`, `budget_range`). No personal data. Page views come from gtag `config` plus GA4 enhanced measurement history changes; nothing sends them manually.
- **Needs the owner:** GA4 Measurement ID in Vercel (`NEXT_PUBLIC_GA_MEASUREMENT_ID`, Production), then a redeploy; mark `generate_lead` as a key event; turn off enhanced-measurement "Form interactions".
- **2026-11-16 update:** `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-JM7QL85NJX` is set in Vercel Production (not Preview); it reaches the live site only with the next production build. No GTM container (GTM-TD8PWFZ or other) exists in the code or on the live site. `/terms-and-conditions` now redirects 301 to `/terms` (`next.config.ts`). Verified locally with the real ID: no Google request before consent; one `page_view` per load and per client-side navigation (including back); all events fire; `generate_lead` only on success; withdrawal stops sending and deletes `_ga` cookies.
- **Contact email, 2026-11-16 22:13 PKT:** a labelled live test to www.imagyn.co `/api/contact` returned 200 `{"ok":true}` (Resend accepted it with a message id; no `[contact]` error logged). The 05:37 PKT 403 no longer occurs; no code or Vercel variable was changed for this. The Resend variables are Vercel Sensitive variables and cannot be pulled, so they were not read. Inbox delivery is to be confirmed by the owner.

## 14. Meta Pixel, 2026-11-17 (local only, not deployed)

- `NEXT_PUBLIC_META_PIXEL_ID=470534045713337` set in Vercel Production only; live only after the next production build.
- `src/lib/consent-scripts.ts`: official-snippet stub (`version`, `push`), `set autoConfig false` before `init`. Meta's own history tracking counts client-side PageViews; the manual PageView in `CookieConsent.tsx` was removed because the pixel drops a second hand-sent PageView in the same document (verified), which undercounted.
- `src/lib/analytics.ts`: `Lead` (on `generate_lead`, `content_name: "contact"`), `Contact` (email, phone, WhatsApp clicks), custom `StartProject`. No parameters from visitor input.
- `src/lib/consent.ts`: `CONSENT_VERSION = 2`. A v1 choice that declined marketing carries over silently; one that accepted marketing keeps analytics but is asked again before Meta loads (it was given while marketing was described as "not in use").
- Cookie Policy and Privacy Policy wording drafted for owner approval; not published (live text in Sanity still says GA4 and Meta are not in use).
- **2026-11-17, production readiness:** banner and preferences dialog name Google Analytics 4 and Meta Pixel. Privacy and Cookie Policy rewritten in `src/lib/legal-copy.ts` (enquiry form via Resend, GA4, Meta Pixel, providers, international processing, retention, withdrawal). Production reads these pages from Sanity, so the live text changes only when `scripts/update-legal-tools.ts` is run with APPLY=1 (owner approval required; dry run on production passed: no drafts, no Studio edits). Live deployment `dpl_6YZcPdiuwUB75Nw8GHPnVCAKuBNu` matches `snapshot/launch-2026-11-16` file for file; a deployment of the current tree changes 15 files: 14 are uploaded (`docs/` is excluded by `.vercelignore`), and of those, `scripts/update-legal-tools.ts` never runs on the site.

## 15. Release, 2026-11-17 04:26 PKT

- Snapshot `snapshot/release-2026-11-17` = `684fae2` (parent `ef890c5`), built in worktree `/Users/bilalzaib/imagyn-release-2026-11-17`. Preview `dpl_ZVxdvJxWHi7yMUNELehAdwCFFSc7` (pc10iyvr7, built with the public IDs and production dataset as overrides) promoted to Production `dpl_5b72bc8kReRgiVuKyRbVMvmKcnsT` (pnba0u3jn). Source identical to the snapshot (228/228). Rollback: `dpl_6YZcPdiuwUB75Nw8GHPnVCAKuBNu`.
- Sanity production: `legalPage-privacy` and `legalPage-cookies` updated by `scripts/update-legal-tools.ts` (only lastUpdated, sections, ownerReview); backup in `scripts/backups/legal-production-2026-11-16T23-31-29-899Z.json`. Both live pages show the new text dated 17 November 2026.
- Verified on www: no tag before consent; one PageView/page_view per page incl. back; StartProject, Contact x2, Lead received in Meta Test Events (test code TEST21510); one labelled real enquiry at ~04:34 PKT returned 200, Lead/generate_lead fired once after success only; no form data in hits; withdrawal stops both and removes cookies.
- Open: Meta diagnostic "Confirm domain" (add imagyn.co to the pixel's allowlist), GA4 Realtime not checked (no access), owner Events Manager/GA4 settings, legal review.
