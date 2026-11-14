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
