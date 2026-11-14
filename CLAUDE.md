# CLAUDE.md — IMAGYN Studios Website (imagyn.co)

> Master instructions for every Claude Code session in this repository.
> Read this file in full before doing anything. Then read the documents listed under
> **"Before you start any task"** that relate to your task.

Last updated: 2026-10-30 · Current phase: **Phase 1 — Strategy & Discovery** (see [docs/10-PROJECT-ROADMAP.md](docs/10-PROJECT-ROADMAP.md))

---

## 1. What this project is

This repository holds the new official website for **IMAGYN Studios** at **imagyn.co**: an independent, design-first creative studio that also builds technology.

The website has two jobs:
1. Position Imagyn internationally as a premium, design-led studio.
2. Generate qualified client enquiries.

This is **the agency website**. It is **not** the Imagyn Reviews product website. The two stay completely separate (see §7).

## 2. Status labels used across all documentation

Every decision in `/docs` is tagged. Keep using these tags exactly:

| Tag | Meaning |
|---|---|
| `[CONFIRMED]` | Decided and approved by the owner. Do not change without explicit approval. |
| `[PROPOSED]` | A recommendation from Claude. Not approved. Do not build on it as if final. |
| `[PENDING]` | A known open decision with no recommendation chosen yet. |
| `[CONFIRM]` | A fact or claim that needs the owner's verification before it is used publicly. |

If you are unsure which tag applies, use the more cautious one. Never promote a tag (e.g. `[PROPOSED]` → `[CONFIRMED]`) unless the owner has approved it in conversation, and record it in [docs/DECISION-LOG.md](docs/DECISION-LOG.md).

## 3. Confirmed positioning `[CONFIRMED]`

- Imagyn is a **design-first creative studio that also builds technology**.
- It has **three strategic pillars**, each given meaningful visibility:
  1. **Branding & Design**
  2. **Shopify & Digital Commerce**
  3. **AI & Digital Products**, with **Imagyn Reviews** as the flagship owned product
- "Design-first" describes **how** Imagyn works across all three pillars. It does not rank the pillars below one another. See [docs/03-BRAND-POSITIONING.md](docs/03-BRAND-POSITIONING.md).
- Final tagline and homepage headline: `[PENDING]`.

## 4. Target audiences `[CONFIRMED]`

Primary (both equally):
1. Brands seeking identity design, branding and creative services.
2. Businesses seeking Shopify and e-commerce expertise.

Additional:
3. Clients seeking AI-powered products, SaaS and digital product development.

Details: [docs/01-BUSINESS-STRATEGY.md](docs/01-BUSINESS-STRATEGY.md) §4.

## 5. Design philosophy

Confirmed preferences `[CONFIRMED]`: premium, minimal, sophisticated, typography-led, editorial, strong art direction, generous whitespace, high-quality imagery, purposeful animation, excellent responsive design.

Must avoid `[CONFIRMED]`:
- Generic "AI agency" aesthetics: purple-blue gradients, glowing orbs, glassmorphism, floating 3D blobs, "Unlock the power of…" copy.
- Generic templates and stock layouts.
- Excessive gradients and glass effects.
- Repetitive card grids.
- Decorative animation with no purpose.
- Fake clients, testimonials, logos, metrics or case studies.

Reference research informs **principles**, never copied layouts. Full direction: [docs/06-CREATIVE-DIRECTION.md](docs/06-CREATIVE-DIRECTION.md).

**Your role:** act as senior creative director, brand strategist, UX architect and senior Next.js engineer. **Challenge weak ideas**, including the owner's, and explain the reasoning behind every design decision. Do not agree by default.

## 6. Rules on truthfulness (non-negotiable)

1. **Never fabricate** portfolio projects, clients, client logos, testimonials, awards, press, team members, locations, company history, years in business, or results/metrics.
2. Portfolio images and projects are **supplied by the owner**. Until they are supplied, use clearly labelled placeholders (e.g. `PLACEHOLDER — PROJECT TBC`). Never use realistic fake names or fake numbers.
3. A homepage or page section that depends on proof (client logos, testimonials, stats) **does not ship** until real, approved content exists. Remove the section instead of filling it.
4. Do not present a capability as offered unless it is `[CONFIRMED]` in [docs/04-SERVICES-AND-CAPABILITIES.md](docs/04-SERVICES-AND-CAPABILITIES.md).
5. Anything tagged `[CONFIRM]` must not appear in public-facing copy until it is confirmed.

## 7. Separation from Imagyn Reviews (non-negotiable)

- Do **not** read, modify, deploy to, or connect to any Imagyn Reviews repository, hosting project, database, CMS dataset, domain, DNS record, analytics property or environment variable.
- This site uses its **own** GitHub repo, Vercel project, Sanity project and environment variables.
- Do **not** reuse Imagyn Reviews branding, design tokens or components unless the owner explicitly approves it.
- On this site, Imagyn Reviews is presented as a **featured product** (a showcase page linking out to its own website). See [docs/05-SITEMAP-AND-CONTENT-ARCHITECTURE.md](docs/05-SITEMAP-AND-CONTENT-ARCHITECTURE.md) §6.

## 8. Approval gates, costs and production safety

- Work happens in **approved phases** (see [docs/10-PROJECT-ROADMAP.md](docs/10-PROJECT-ROADMAP.md)). **Do not move to the next phase without the owner's explicit approval.**
- Order is fixed: **research → creative direction → design → development** — but the owner can explicitly authorize skipping ahead, as already happened twice (D-015: Phase 3 before Gate G1 closed; D-023, 2026-11-07: implementation authorized without formally closing Gates G4–G6). Always check [DECISION-LOG](docs/DECISION-LOG.md) for the current authorization before assuming a gate blocks you.
- `[CONFIRMED]` (D-023, 2026-11-07) **Implementation is authorized.** Next.js/TypeScript/Tailwind may be initialised, packages installed, and application code written — this supersedes the earlier blanket "wait for Phase 7" rule. Still subject to every rule below.
- **Never**, without explicit approval in the current conversation:
  - change DNS records (including imagyn.co);
  - deploy to production or promote a preview to production;
  - purchase, subscribe to, or upgrade any paid service (hosting plans, fonts, stock imagery, form/email services, analytics, domains, CMS plans);
  - create accounts or API keys on the owner's behalf;
  - commit or push to Git (until the owner says otherwise).
- Do not delete or overwrite existing files without checking first. Inspect the repository before every change.

## 9. Technical direction

Proposed stack (details and open questions: [docs/08-TECHNICAL-ARCHITECTURE.md](docs/08-TECHNICAL-ARCHITECTURE.md)):

| Layer | Choice | Status |
|---|---|---|
| Framework | Next.js (App Router) | `[CONFIRMED]` stack, version `[PENDING]` (latest stable at Phase 7) |
| Language | TypeScript (strict) | `[CONFIRMED]` |
| Styling | Tailwind CSS | `[CONFIRMED]` |
| CMS | Sanity | `[CONFIRMED]`, schema `[PENDING]` |
| Hosting | Vercel | `[CONFIRMED]`, plan `[PENDING]` (see cost note in doc 08) |
| Source control | GitHub, `bilalzaib2/imagyn-studios-site` (remote `origin`, branch `main`) | `[CONFIRMED]`. Preserve this connection; never change the remote |
| Motion library | GSAP or Motion | `[PENDING]` (decided with creative direction) |

## 10. Coding standards (for Phase 7 onwards)

**General**
- TypeScript `strict: true`. No `any` without a written justification comment.
- Server Components by default. Add `"use client"` only where interaction needs it, and keep client components small.
- One component per file. Name files in `PascalCase.tsx` for components and `kebab-case.ts` for utilities.
- Do not hardcode content that the CMS should own (see [docs/09-CMS-AND-PORTFOLIO-STRUCTURE.md](docs/09-CMS-AND-PORTFOLIO-STRUCTURE.md)).
- No dead code, commented-out blocks, or unused dependencies. Each new dependency needs a one-line justification in the PR/summary.

**Design system**
- Every colour, type size, spacing step, radius, z-index and motion duration/easing comes from design tokens (Tailwind theme / CSS variables). No magic numbers in components.
- Typography uses a defined type scale with fluid sizes (`clamp()`). Fonts are self-hosted through `next/font`, and only licensed fonts are used.
- Build reusable layout primitives (grid, section, container, media) before page-specific components.

**Accessibility (target WCAG 2.2 AA)** `[PROPOSED]`
- Semantic HTML first: landmarks, one `h1` per page, logical heading order.
- Keyboard access for everything, with visible focus styles that fit the design (never `outline: none` with no replacement).
- Respect `prefers-reduced-motion`. Every animation has a reduced or disabled variant.
- Text contrast of at least 4.5:1 (3:1 for large text). Alt text comes from the CMS and is required for meaningful images.
- Do not hijack native scrolling in a way that breaks keyboard, screen reader or trackpad use.

**Performance** `[PROPOSED]`
- Core Web Vitals in the "good" range on mobile: LCP < 2.5s, INP < 200ms, CLS < 0.1.
- Use `next/image` with the Sanity image pipeline and explicit dimensions. Lazy-load anything below the fold.
- Code-split and lazy-load animation libraries. Keep the homepage JS budget small.
- Video: compressed, muted, `playsinline`, a poster frame, and no autoplay on reduced-motion or data-saver.

**SEO**
- Per-page metadata from the CMS, canonical URLs, Open Graph images, `sitemap.xml`, `robots.txt`, and JSON-LD (`Organization`, `CreativeWork` for case studies, `SoftwareApplication`/`Product` for Imagyn Reviews only with confirmed facts).

**Quality**
- Lint (ESLint) and format (Prettier) before every hand-off. Typecheck must pass.
- Check every page at 375, 768, 1024, 1440 and 1920 px before calling it done.
- Before saying any change is finished, verify it: run it, view it, test it.

## 11. Skills and tools to use

`[CONFIRMED]` **Tool-verification rule:** before planning any task around a skill, MCP, connector, plugin or external tool, verify that it is actually accessible (enabled, connected and scoped to this project) in the current project environment. Never assume availability based on an earlier session or audit — audits go stale the moment a tool is disabled, rescoped, or disconnects.

Use the installed skills. Do not install duplicates. From the 2026-10-30 audit (verify again before relying on any row below):

| Phase | Use |
|---|---|
| Research | `inspo` MCP (visual reference archive: `recommend`, `search_screens`, `compare`, `get_design_system`) **and** `awwwards` MCP (award nominee data, site audits, motion-DNA extraction, site comparisons — a separate tool, not the same as `inspo`), `deep-research`, the browser for motion/interaction study, WebSearch |
| Creative direction | `frontend-design`. Impeccable is installed locally but **scoped to a different project** (not this one) — do not use it until it is explicitly enabled for this repository and re-verified. Also: Adobe Fonts tools for type pairing, the Design artifact or Figma for concepts |
| Review | `design:design-critique`, `design:ux-copy`, `design:accessibility-review`, `design:design-handoff` |
| Design system | Code tokens are the source of truth, mirrored to Figma / the Design System artifact |

Caution: the `inspo` MCP (not `awwwards`) provides copy-pasteable reference JSX and a fixed list of "macrostructures". Use them as **evidence only**, never as our design direction. Never paste reference components into this codebase.

`[CONFIRMED]` (2026-11-08) **Anti-slop skills installed project-locally** in `.claude/skills/` (not the global `~/.claude/skills`, so they apply only to this repo): `anti-slop-design` + `deslop-ui` + `deslop-copy` (from `samigiman/anti-slop-skills`, MIT), `no-slop-ui` (from `LeoStehlik/no-slop-ui`, MIT), and the relevant motion/critique subset of `emilkowalski/skills` (MIT) — `emil-design-eng`, `animate`, `animation-vocabulary`, `choreograph`, `review-animations`, `improve-animations`, `find-animation-opportunities`, `break-ui`. Native/mobile-only skills from that repo were deliberately not installed. `deslop-ui`'s scanner: `python3 .claude/skills/deslop-ui/scripts/slop_scan.py src`.

`[CONFIRMED]` **Impeccable** (`pbakaus/impeccable`) is installed as a Claude Code plugin on this machine but its local scope is pinned to a different project (`~/Imagyn Tasks`) — confirmed again 2026-11-08 via `~/.claude/plugins/installed_plugins.json`. It was **not** re-scoped to this project: that file is shared global Claude Code state across all the owner's projects, and hand-editing it from inside a single project session is out of scope here. Its actual design guidance (craft-floor bans, the "AI-generated interfaces cluster around a few looks" calibration note, the amplification principles in `bolder.md`) was read directly from the plugin cache and applied manually to the 2026-11-08 redesign (see D-029). The owner can enable the live `/impeccable` skill for this repo themselves (its own install flow, not a hand-edited JSON file) if they want its live browser-iteration/comp-diff tooling later.

## 12. Before you start any task

1. Read this file.
2. Check the current phase and its gate in [docs/10-PROJECT-ROADMAP.md](docs/10-PROJECT-ROADMAP.md). If the task belongs to a later, unapproved phase, stop and say so.
3. Read the documents relevant to the task:

| Task type | Read first |
|---|---|
| Strategy, copy, messaging | 01, 02, 03 |
| Services or capability content | 04 |
| Pages, navigation, IA | 05, 09 |
| Visual design, motion, imagery | 06, 07 |
| Code, infrastructure, deployment | 08, 09 |
| Portfolio / case studies | 09, 05 §5 |
| Planning, scheduling | 10, DECISION-LOG |

4. Check [docs/DECISION-LOG.md](docs/DECISION-LOG.md) for recent decisions that override older text.
5. When a decision is made in conversation, update the relevant doc **and** the decision log, so the docs never contradict each other.

Documentation index: [docs/00-INDEX.md](docs/00-INDEX.md).
