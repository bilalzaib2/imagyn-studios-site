# 10 — Project Roadmap

Last updated: 2026-10-30 · Related: [CLAUDE.md](../CLAUDE.md) · [DECISION-LOG](DECISION-LOG.md)

> `[CONFIRMED]` Work proceeds in approved phases. **Order is fixed: research → creative direction → design → development.** No phase starts until the previous gate is approved by the owner. Durations are `[PENDING]`; dates will be set once the owner confirms availability of content and feedback time.

---

## Current position

**Phase 1 — Strategy & Discovery: in progress, not gated.** Done: skills/tools audit (2026-10-30); documentation foundation (2026-10-30); D-OPEN-01 resolved as D-015 (2026-10-30). Gate G1 has not closed — `D-OPEN-02` to `D-OPEN-05` remain open. Per the owner's explicit instruction (2026-11-07), Phase 3 research proceeds in parallel rather than waiting on G1; open Phase 1 decisions stay documented as pending in [DECISION-LOG](DECISION-LOG.md), not resolved by assumption.

**Phase 3 — Competitor research & design inspiration: superseded by direct owner authorization (2026-11-07).** Research findings (REF-001–012 in [07](07-DESIGN-REFERENCES.md)) directly informed the creative direction (D-021, D-022) and are retained as reference material, but Gate G3 was never formally closed — the owner moved straight to implementation (D-023) rather than requiring a completed synthesis first. R4/R6/R7/R8 candidate pools in [07 §6](07-DESIGN-REFERENCES.md#6-reference-log) remain un-live-visited; revisit only if a future decision needs them.

**Phase 4 — Creative direction: confirmed directly by the owner (2026-11-07), not via the Phase 4 deliverables process below.** Direction: **Premium Expressive Minimalism**, structural blueprint **Oscar** (locked), five secondary references each with a named role (D-021, D-022). Gate G4 was not formally closed (no 2–3 routes were produced and critiqued) — the owner approved one direction directly. Exact typefaces/palette/motion tokens remain open and are being resolved during implementation itself, not as a separate pre-build deliverable.

**Phase 5 (sitemap/wireframes) and Phase 6 (homepage design) — compressed into direct implementation per D-023 (2026-11-07).** The owner explicitly authorized moving straight into Phase 7 build work ("Do not spend another phase endlessly researching... begin building the actual website"). Gates G5 and G6 were not formally closed as separate approvals; sitemap/IA decisions and homepage composition are being made and recorded as part of Phase 7 implementation, in [05](05-SITEMAP-AND-CONTENT-ARCHITECTURE.md) and this file, as they happen.

**Phase 7 — Full website implementation: in progress, started 2026-11-07.** Prerequisites from the table below (stack versions, motion library decision, paid-service approval) are tracked as they come up, not as a blocking pre-check, per the owner's authorization. No commits/pushes, no paid services, no production deploy without separate explicit approval (unchanged, D-010).

**Built so far (D-025, D-026, D-027, D-028):** Next.js/React/TypeScript/Tailwind scaffold; homepage with all 10 content beats from the owner's brief, hero rebuilt around an oversized wordmark (Oscar's confirmed strongest structural device); shared `Nav` (rebuilt full-screen mobile overlay, matching REF-007's verified pattern) and `Footer`; `/work` with category filtering and a full reusable case-study template; `/services` with three genuinely differentiated pillar pages (distinct process + highlight presentation per pillar); `/studio` with an engagement-model section; `/insights` with a topic preview; `/contact` with a two-column layout; `/privacy`, `/terms`; breadcrumbs + `BreadcrumbList` JSON-LD on case-study and service pages; design tokens; basic SEO (metadata, OG/Twitter, Organization JSON-LD, sitemap.xml, robots.txt). Production build passes (22 routes), 0 lint errors, 0 console errors.

**Visual QA this session (2026-11-08):** found and fixed a critical, sitewide Tailwind v4 bug (D-027) that had been silently breaking the entire typographic/colour design-token system since D-025 — visually confirmed fixed via screenshots. Mobile breakpoint visually verified for real this time (the browser pane rendered at a genuine 406px mobile viewport this session, plus a local scaled-iframe harness for 375/768/1440 spot checks — see D-027's note that D-025's "manual check" was not a reliable verification method).

**Full redesign, same day (D-029, D-030):** the owner rejected the whole visual system as "AI slop" after reviewing it live. Replaced with a new near-monochrome, grid-led design system (`docs/REDESIGN-ART-DIRECTION.md`) — see that doc for the full brief and the three internal directions considered. Removed the three-card pillar grid, every eyebrow label, decorative section numbering, and all empty placeholder rectangles (replaced with original generated concept-study compositions). Installed three anti-slop skill sets project-locally and ran the scanner clean. A second real bug (invisible button text from a Tailwind cascade-order issue, not the same root cause as D-027) was found and fixed during this pass's own visual verification. **Still open:** CMS wiring (Phase 8), full real case-study/Studio/Insights content, further motion/interaction polish (the `emilkowalski/skills` motion set is installed and ready for that pass), and a genuinely resized (not harness-simulated) tablet/desktop check — this environment's browser tool still cannot change its own rendered viewport width.

## Phase overview

| Phase | Name | Gate | Status |
|---|---|---|---|
| 1 | Strategy & discovery | G1 Strategy approved | **In progress** |
| 2 | Portfolio & capability audit | G2 Portfolio set confirmed | Not started |
| 3 | Competitor research & design inspiration | G3 Research reviewed | **Superseded** — see Current position |
| 4 | Creative direction & visual concepts | G4 Creative route approved | **Confirmed directly by owner**, not via gate |
| 5 | Sitemap, content strategy & wireframes | G5 IA & wireframes approved | **Compressed into Phase 7** |
| 6 | Homepage design & approval | G6 Homepage design approved | **Compressed into Phase 7** |
| 7 | Full website implementation | G7 Build review approved | **In progress** |
| 8 | Sanity CMS integration | G8 CMS & content sign-off | Not started |
| 9 | Responsive, accessibility, SEO & performance testing | G9 QA passed | Not started |
| 10 | Preview deployment & production launch | G10 Launch approved | Not started |

Phases 7 and 8 may overlap in practice (CMS-driven components are built against the schema), but **G7 and G8 are separate approvals**.

---

## Phase 1 — Strategy & discovery
**Goal:** a shared, written understanding of the business, audiences, positioning and website goals.
**Deliverables:** documentation foundation (this repo's `/docs`); answers to open questions; confirmed positioning statement; identity decision (keep vs refresh, see [03 §7](03-BRAND-POSITIONING.md#7-visual-identity-status)).
**Skills/tools:** Docs, doc co-authoring.
**Gate G1 — owner approves:** docs 01–04 with no major `[PENDING]` items left in strategy; decisions D-OPEN-01 to D-OPEN-05 resolved.

## Phase 2 — Portfolio & capability audit
**Goal:** know exactly what proof exists for each pillar.
**Deliverables:** portfolio inventory from owner-supplied material ([09 §5](09-CMS-AND-PORTFOLIO-STRUCTURE.md#5-portfolio-intake)); asset-quality assessment; gap analysis per pillar; confirmed services list (update [04](04-SERVICES-AND-CAPABILITIES.md) proof column); Imagyn Reviews facts confirmed.
**Skills/tools:** owner files; Webflow MCP (read-only, existing case studies); Adobe image tools for checking asset quality.
**Gate G2 — owner approves:** the launch case-study shortlist, client permissions, and the services that will be presented.

## Phase 3 — Competitor research & design inspiration
**Goal:** critical, first-hand research that produces principles, not templates.
**Deliverables:** completed reference log and synthesis in [07](07-DESIGN-REFERENCES.md); competitive positioning summary; anti-reference list.
**Skills/tools:** `inspo` MCP (visual reference archive) and `awwwards` MCP (award nominee data, motion-DNA, site audits — separate tool), browser for live motion study, `deep-research`, WebSearch.
**Gate G3 — owner reviews:** research synthesis and the principles carried into creative direction.

## Phase 4 — Creative direction & visual concepts
**Goal:** a distinctive, approved visual and verbal direction.
**Deliverables:** 2–3 creative routes ([06 §6](06-CREATIVE-DIRECTION.md#6-phase-4-deliverables-proposed)); type pairing (licensing costs presented for approval); palette; grid; motion principles; headline/tagline options ([03 §5](03-BRAND-POSITIONING.md#5-tagline-and-headline--pending)); critique of each route.
**Skills/tools:** `frontend-design` (Impeccable is not enabled for this project — see D-016; do not use until verified), Adobe Fonts tools, Figma or Design artifact, `design:design-critique`.
**Gate G4 — owner approves:** one creative route, typefaces (and their cost), and the headline direction.

## Phase 5 — Sitemap, content strategy & wireframes
**Goal:** final structure and content plan.
**Deliverables:** final sitemap and navigation ([05](05-SITEMAP-AND-CONTENT-ARCHITECTURE.md)); page-by-page content plan and copy drafts; wireframes (desktop + mobile) for all templates; content model refined ([09](09-CMS-AND-PORTFOLIO-STRUCTURE.md)).
**Skills/tools:** Figma / Design artifact, `design:ux-copy`.
**Gate G5 — owner approves:** sitemap, wireframes and the content model.

## Phase 6 — Homepage design & approval
**Goal:** a fully designed homepage that sets the standard for every other page.
**Deliverables:** high-fidelity homepage (desktop, tablet, mobile); motion spec and prototype of key interactions; design tokens; handoff spec.
**Skills/tools:** Figma / Design artifact, `design:design-critique`, `design:design-handoff`, `design:accessibility-review` (contrast and focus at design stage).
**Gate G6 — owner approves:** homepage design and motion. **This is the last gate before any code is written.**

## Phase 7 — Full website implementation
**Goal:** production-quality build of all templates.
**Deliverables:** Next.js app scaffolded inside the existing repository (only after G6); design system in code; all page templates; motion; enquiry form; placeholder content clearly labelled.
**Prerequisites:** stack versions confirmed; owner permission for commits/pushes; motion library decision; any paid services approved.
**Gate G7 — owner approves:** build review on a preview URL (no production).

## Phase 8 — Sanity CMS integration
**Goal:** all content editable by the owner.
**Deliverables:** final schema; Studio structure; preview/draft mode; revalidation webhooks; real approved content entered; editor guide.
**Gate G8 — owner signs off:** CMS usability and content accuracy.

## Phase 9 — Responsive, accessibility, SEO & performance testing
**Goal:** launch-quality site.
**Deliverables:** test report across 375/768/1024/1440/1920 and real devices; WCAG 2.2 AA audit and fixes; Core Web Vitals and Lighthouse results ([08 §4](08-TECHNICAL-ARCHITECTURE.md#4-performance-budget-proposed)); SEO checklist (metadata, sitemap, structured data, redirects); cross-browser check; content proofread.
**Gate G9:** QA passed with no open critical/high issues.

## Phase 10 — Preview deployment & production launch
**Goal:** a safe launch.
**Deliverables:** final preview; launch checklist; rollback plan; DNS change plan for imagyn.co (records listed, TTLs, timing); post-launch monitoring.
**Gate G10 — explicit owner approval required for each of:** production deployment, any paid plan activation, and **DNS changes on imagyn.co**. Imagyn Reviews DNS and infrastructure are never touched.

---

## Standing rules at every phase

- No fabricated content, ever ([CLAUDE.md §6](../CLAUDE.md)).
- No costs, DNS changes, production deploys, commits or pushes without explicit approval ([CLAUDE.md §8](../CLAUDE.md)).
- Update the docs and [DECISION-LOG](DECISION-LOG.md) whenever a decision is made.
