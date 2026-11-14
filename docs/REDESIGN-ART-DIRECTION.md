# Redesign — Art Direction

Status: `[CONFIRMED]` — built 2026-11-08, supersedes the Phase 7 visual system (D-021–D-025). Decision record: D-029.

## 0. Why the previous build was rejected

The owner's own words: "The site still looks like AI slop." Checked against three independent anti-slop references (`pbakaus/impeccable`'s craft-floor bans and its "AI-generated interfaces cluster around a few looks" calibration note, `samigiman/anti-slop-skills`'s slop catalogue, `LeoStehlik/no-slop-ui`'s banned-patterns list — all installed project-locally in `.claude/skills/`, see CLAUDE.md §11), the previous build matched the generic pattern almost exactly:

- Warm cream ground (`#f6f3ee`) + a terracotta/rust accent — named verbatim in Impeccable's calibration note as one of the handful of looks every AI-generated interface converges on.
- An oversized italic serif wordmark as the hero's whole idea — a mood, not a mechanism.
- Three identical pillar cards (icon-adjacent heading + body, same size, same shape) — the single most-named anti-pattern across all three references.
- Uppercase, letter-spaced "eyebrow" labels above nearly every heading — a hard ban in two of the three references ("no brief earns it back").
- `01 / 02 / 03` section numbering as a structural device with no information in the sequence — also explicitly banned.
- Empty dashed rectangles for portfolio placeholders — communicates "unfinished," not "premium."

None of this was wrong code. It was safe, default taste. This document replaces it.

## 1. Visual thesis

**Imagyn is a production studio, not a mood board.** The site should feel like looking at a precisely run studio's own working system — a visible grid, exact measurements, one confident typographic voice, one functional colour — rather than a warm editorial magazine. Confidence comes from restraint and precision, not from a giant wordmark.

## 2. Visual personality

Exact, structural, quietly technical, international. Closer to a Swiss/international-style studio system than to an editorial blog. Still warm enough to read as a creative (not purely corporate) studio — the warmth comes from generous whitespace and considered motion, not from cream and serif italics.

## 3. Typography

**Single family, no pairing: Hanken Grotesk** (self-hosted via `next/font/google`, weights 400/500/600/700/800).

Why: the owner asked directly to match Oscar's own typeface. Oscar's actual computed font is `Bdogrotesk` — a custom face bundled and licensed only with that paid Webflow template (confirmed via `getComputedStyle` on the live site, 2026-11-08). That file cannot be reproduced here — CLAUDE.md's non-negotiable rule against copying Oscar's proprietary assets, and ordinary font licensing, both forbid it. Hanken Grotesk is the closest freely-licensed match in letterform character (circular bowls, flat-cut apex on the A, confident uniform stroke) available to self-host legitimately. This is a deliberate reference-match, not a default pick — Space Grotesk/DM Sans/Archivo were considered and rejected as the more overused "training-data default" choices.

No serif anywhere. No italic display treatment. Scale is built from real steps (not a single oversized clamp): 14 / 16 / 20 / 28 / 40 / 64 / 96px fluid-scaled, each with a deliberate weight, not just a bigger size of the same 400 weight.

## 4. Colour system

Near-monochrome, matching Oscar's own actual palette (black/white, colour carried by photography we don't have) plus one functional accent:

- `--ink`: `#0A0A0A` — true near-black, not warm.
- `--paper`: `#FFFFFF` on primary content sections, `#F0F0EE` (cool, not cream) for secondary surfaces.
- `--accent`: `#2A4DFF` — a precise signal blue, used only functionally (links, active state, focus, the grid-line device). Never decorative, never a gradient, never paired with purple/indigo.
- Dark sections (hero, footer) invert to `--ink` ground / `--paper` text — mirrors Oscar's own dark-hero-into-light-content rhythm instead of staying one flat warm tone top to bottom.

## 5. Layout and grid philosophy

A visible 12-column grid, expressed as real thin rule lines (`--color-border`, 1px), not implied by invisible Tailwind gutters. The grid lines are a genuine structural device carried through nav, hero, section dividers, portfolio index and footer — the signature visual element (§14). No card-shaped containers; content sits directly on the grid.

## 6. Hero concept

Not a giant wordmark. A full-bleed dark section with: the grid lines visible immediately, a short, factual statement (not a mood line) set at a real but bounded display size (max ~6rem, never viewport-filling), and — in place of unavailable photography — a live, structural graphic built from the grid itself (see §14) as the "image" the hero needs. The primary action sits directly under the statement, not scrolled away from it.

## 7. Portfolio art direction

No empty rectangles. Each placeholder slot is an **original, labelled concept study** — a generated geometric/typographic composition (grid studies, type-construction studies, colour-field studies), built in code (SVG/CSS), one per project slot, visually distinct from its neighbours. Each carries a visible, honest label: "Concept study — real project pending," never a client name. Layout is an asymmetric index (large/small alternating), not a uniform card grid.

## 8. Three-pillar presentation concept

Not three identical cards. A single continuous index: each pillar is a full-width row with its own distinct internal composition (already partly true from the 2026-11-08 Phase D work — the type-sample / spec-sheet / product-shot differentiation is kept and extended), separated by grid rule lines, not boxed into equal containers. Imagyn Reviews keeps its own distinct block inside the AI & Digital Products row, not a fourth row.

## 9. Image treatment and cropping rules

No stock photography standing in for work (CLAUDE.md §6 unchanged). Where a plate is needed, it is an authored SVG/CSS composition, not a cropped photo. Fixed aspect ratios per use (portfolio index: `4:5` portrait-leaning, not `4:3`), full-bleed only in the hero graphic.

## 10. Motion and interaction principles

One authored moment per view, not scattered effects (Impeccable's craft-floor rule, and `emil-design-eng`'s frequency test: nav/links are seen hundreds of times a day — no entrance animation on them). Grid lines draw in once on first load (one orchestrated moment, `choreograph`-style, not per-section scroll-reveal). Hover states change colour/weight, never scale. `prefers-reduced-motion` fully respected (unchanged from Phase 7).

## 11. Header and navigation behaviour

Kept as a full-screen dark takeover on mobile (verified first-hand against Oscar, 2026-11-08), refined: grid lines now visible inside the overlay too, nav links set in Hanken Grotesk at real display weight, no uppercase. Desktop nav is a thin single rule-line header, not a soft blurred bar.

## 12. Footer concept

Dark (`--ink`), grid lines carried through, no card-shaped contact block. Plain columns on a visible rule grid.

## 13. Mobile design direction

Grid collapses from 12 to 4 visible columns; rule lines persist (narrower gutters, same device). Portfolio index goes single-column but keeps its asymmetric sizing, not a uniform stack.

## 14. Distinctive signature visual element

**The grid itself.** Thin rule lines marking real column boundaries, visible everywhere, used as the one graphic in the hero (an abstract composition built from the grid lines themselves — intersecting rules, a few filled cells in `--accent`), as portfolio-placeholder material, and as section dividers. This is genuinely load-bearing structure rendered visible, not decoration bolted on — the opposite of a gradient blob.

## 15. Anti-patterns that must never appear (binding)

No eyebrow/kicker labels. No uppercase+tracked micro-labels. No `01/02/03` section numbering. No same-size three-card grids. No gradients (text or background). No glassmorphism/backdrop-blur-as-decoration. No pill buttons as the default button shape (rectangular, small radius). No italic display serif. No cream/terracotta palette. No empty dashed-rectangle placeholders. No scroll-triggered fade-up on every section.

## ASCII wireframe — homepage, desktop

```
┌──────────────────────────────────────────────────────────────┐
│ Imagyn Studios     │ Work │ Services │ Studio │ Insights │ Contact │  ← 1px rule, no blur
├──────┬──────┬──────┬──────┬──────┬──────┬──────┬──────┬──────┤
│      │      │      │      │      │      │      │      │      │  ← dark hero,
│      │   We design, build and      │   grid-line      │      │     grid visible
│      │   ship brands, commerce     │   graphic        │      │
│      │   and products.             │   (accent cells) │      │
│      │   [Start a project]         │                  │      │
├──────┴──────┴──────┴──────┴──────┴──────┴──────┴──────┴──────┤
│  Work                                             [See all →] │
│ ┌───────────────┐   ┌──────┐                                  │
│ │  large concept│   │ small│   ← asymmetric index, not cards  │
│ │  study         │   │ study│                                 │
│ └───────────────┘   └──────┘                                  │
├─────────────────────────────────────────────────────────────┤
│  Branding & Design ─────────────────────────── [Aa study]     │  ← full-width row,
├─────────────────────────────────────────────────────────────┤     not a card
│  Shopify & Digital Commerce ─────────────────── [spec sheet]  │
├─────────────────────────────────────────────────────────────┤
│  AI & Digital Products ──────────────────────── [Imagyn Reviews]│
├─────────────────────────────────────────────────────────────┤
│  Studio approach — three principles, set as a single row       │
├─────────────────────────────────────────────────────────────┤
│  Insights — planned topics                                     │
├─────────────────────────────────────────────────────────────┤
│  Have a brand, a store or a product to build?  [Start a project]│
├──────┬──────┬──────┬──────┬──────┬──────┬──────┬──────┬──────┤
│ Imagyn Studios │ Navigate │ Product │  © 2026         Privacy  │  ← dark footer,
└──────┴──────┴──────┴──────┴──────┴──────┴──────┴──────┴──────┘     grid persists
```

## Internal directions considered

1. **Technical Ledger / Registration Grid** (chosen) — visible structural grid as the signature device, near-monochrome + one functional accent, single confident grotesk. Strongest match to Oscar/Morillas' actual confidence and buildable entirely in code without photography.
2. **Kinetic Dark Reel** — near-black throughout, cropped oversized type, a "cursor/scan" motif. Rejected: without real photography or video (Oscar's own hero device), an all-dark type-only page risks reading as heavy rather than confident.
3. **Constructed Index / Swiss System** — closest sibling of the chosen direction, pure tabular/index layout with no dark hero at all. Rejected in favour of direction 1 because Oscar's own hero is dark and image-led; keeping one dark hero section preserves that structural echo while the rest of the site stays light and precise.
