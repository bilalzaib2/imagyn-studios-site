# IMAGYN Studios — imagyn.co

The new official website for **IMAGYN Studios**: an independent, design-first creative studio that also builds technology.

## Purpose

- Position Imagyn internationally as a premium, design-led studio.
- Present three strategic pillars with meaningful visibility:
  1. **Branding & Design**
  2. **Shopify & Digital Commerce**
  3. **AI & Digital Products**, with **Imagyn Reviews** as the flagship owned product
- Generate qualified client enquiries.

This is the **agency** website. It is entirely separate from the Imagyn Reviews product website and its infrastructure.

## Current status

| | |
|---|---|
| **Phase** | Phase 7 — Full website implementation, in progress (owner-authorized directly, 2026-11-07 — see [docs/DECISION-LOG.md](docs/DECISION-LOG.md) D-023) |
| **Documentation** | ✅ Documentation foundation (2026-10-30); creative direction confirmed and research logged (2026-11-07) |
| **Design** | Redesigned 2026-11-08 after owner review (D-029/D-030): near-monochrome, grid-led system — see [docs/REDESIGN-ART-DIRECTION.md](docs/REDESIGN-ART-DIRECTION.md). Primary reference: Oscar (locked) |
| **Website implementation** | ✅ Next.js 16 / React 19 / TypeScript / Tailwind v4. Homepage, shared nav/footer, portfolio with filtering + case-study template, three differentiated service pages, Studio/Insights/Contact, breadcrumbs + SEO metadata (`npm run build` passes, 22 routes prerendered, 0 lint errors, anti-slop scanner clean). CMS (Sanity) not yet wired — Phase 8 |
| **Git** | Repository initialised on branch `main`, remote `origin` → `github.com/bilalzaib2/imagyn-studios-site`. **No commits yet.** All files are untracked until the owner chooses to commit |
| **Deployment** | None |

Next step: run `npm install && npm run dev` to preview locally. Remaining pages (full case-study template, deeper Studio/Insights content) and the CMS wiring are next — see [docs/10-PROJECT-ROADMAP.md](docs/10-PROJECT-ROADMAP.md).

## Documentation

Start with **[CLAUDE.md](CLAUDE.md)**, the master instructions for all Claude Code sessions.

| # | Document | Covers |
|---|---|---|
| 00 | [Index](docs/00-INDEX.md) | Map of all documents and status-label legend |
| 01 | [Business Strategy](docs/01-BUSINESS-STRATEGY.md) | What Imagyn is, differentiators, audiences, commercial objectives |
| 02 | [Website Strategy](docs/02-WEBSITE-STRATEGY.md) | Website goals, messaging direction, strategic decisions |
| 03 | [Brand Positioning](docs/03-BRAND-POSITIONING.md) | Design-first positioning, creativity × technology, voice |
| 04 | [Services & Capabilities](docs/04-SERVICES-AND-CAPABILITIES.md) | Services under the three pillars, with verification status |
| 05 | [Sitemap & Content Architecture](docs/05-SITEMAP-AND-CONTENT-ARCHITECTURE.md) | Pages, navigation, homepage sections, case-study structure |
| 06 | [Creative Direction](docs/06-CREATIVE-DIRECTION.md) | Visual principles, typography, imagery, motion, what to avoid |
| 07 | [Design References](docs/07-DESIGN-REFERENCES.md) | Research framework and reference log (empty, to be filled with verified research) |
| 08 | [Technical Architecture](docs/08-TECHNICAL-ARCHITECTURE.md) | Proposed stack, structure, performance, hosting, open technical questions |
| 09 | [CMS & Portfolio Structure](docs/09-CMS-AND-PORTFOLIO-STRUCTURE.md) | Sanity content model (draft), portfolio intake |
| 10 | [Project Roadmap](docs/10-PROJECT-ROADMAP.md) | Ten phases, deliverables and approval gates |
| — | [Decision Log](docs/DECISION-LOG.md) | Every confirmed decision and every open question in one place |

## Status labels

`[CONFIRMED]` decided · `[PROPOSED]` Claude's recommendation, not yet approved · `[PENDING]` open decision · `[CONFIRM]` fact the owner needs to verify before public use.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 — installed and building. Sanity CMS, Vercel hosting and GitHub remain as planned, not yet wired/deployed. See [docs/08](docs/08-TECHNICAL-ARCHITECTURE.md).
