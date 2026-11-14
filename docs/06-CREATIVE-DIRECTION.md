# 06 — Creative Direction

Last updated: 2026-10-30 · Related: [03 Brand Positioning](03-BRAND-POSITIONING.md) · [07 Design References](07-DESIGN-REFERENCES.md) · [08 Technical Architecture](08-TECHNICAL-ARCHITECTURE.md)

> **Status:** This document records the confirmed **preferences** and Claude's **proposed principles**. The actual creative direction (concept, typefaces, palette, grid, motion language) is produced in **Phase 4**, after reference research (Phase 3), and needs owner approval at Gate G4. No visual design work starts before then.

---

## 1. Confirmed creative direction: Premium Expressive Minimalism `[CONFIRMED]`

`[CONFIRMED]` (D-021, 2026-11-07) Imagyn's creative direction is **Premium Expressive Minimalism**: a restrained, editorial, typography-led site frame that lets large project imagery and portfolio content carry expressive energy and colour. The frame stays cohesive and minimal; the work inside it does not have to.

**Reference hierarchy (owner-reviewed; updated 2026-11-07, D-022 — supersedes the 2026-11-07 D-021 hierarchy below it):**

| Reference | Role | What it contributes |
|---|---|---|
| **[Oscar](https://oscar-agency-template.webflow.io)** | **Primary — LOCKED.** "I think this is the one. Lock it. Make like it." (owner, 2026-11-07) | The main structural blueprint: oversized bled-off wordmark over a full-bleed hero video, short-statement headlines, an alternating full-bleed-media/two-column-text/grid/CTA page rhythm. Reproduce the structure and design language with original Imagyn branding/content/assets — never copy source code or assets. Full REF entry: [07 REF-007](07-DESIGN-REFERENCES.md#ref-007--oscar-webflow-agency-template--primary-locked) |
| **[Miles Everett](https://miles-everett.webflow.io)** | Secondary — ~80% of overall design language/layout | Editorial, typographic confidence; body copy set at near-headline scale for narrative sections. [07 REF-009](07-DESIGN-REFERENCES.md#ref-009--miles-everett-webflow-template) |
| **[Morillas](https://morillas.com)** | Secondary — header/navigation | Plain five-item nav, persistent language switcher, scroll-progress feedback. [07 REF-010](07-DESIGN-REFERENCES.md#ref-010--morillas-barcelona) |
| **[Thirstcraft](https://thirstcraft.com)** | Secondary — portfolio section | Two-column alternating large-tile portfolio grid; title + one line + short category tags. [07 REF-011](07-DESIGN-REFERENCES.md#ref-011--thirstcraft-london--glasgow--new-york) |
| **[Eleveight](https://www.eleveight.studio)** | Secondary — services/capabilities/process | Reusable icon+title+description card pattern for benefits and process; text-scramble heading reveal as a motion idea. [07 REF-012](07-DESIGN-REFERENCES.md#ref-012--eleveight-studio) |
| **[Muse](https://themuse.framer.website)**, **[Build in Amsterdam](https://buildinamsterdam.com)**, **[Porto Rocha](https://portorocha.com)** | Previously approved — tone, not structure | Minimal hero/typography (Muse); premium commerce presentation (Build in Amsterdam); expressive editorial storytelling (Porto Rocha). All three verified first-hand: [07 REF-005, 006, 008](07-DESIGN-REFERENCES.md) |

**What stays `[PENDING]` for Phase 4 despite this confirmed direction:** exact typeface pairing, palette, and final motion-token values. This decision confirms the *structural and tonal* direction (Oscar's blueprint, expressed through Imagyn's own type/colour/content), not the finished design-token system — those are still produced and critiqued per [§6](#6-phase-4-deliverables-proposed) and [10-PROJECT-ROADMAP.md](10-PROJECT-ROADMAP.md), now compressed into the implementation work itself per the owner's 2026-11-07 authorization (D-023).

## 2. Confirmed preferences `[CONFIRMED]`

| Preference | Working interpretation `[PROPOSED]` |
|---|---|
| **Premium** | Signalled through restraint, precision and material quality (type, image, detail), not through gold, gradients or "luxury" clichés |
| **Minimal** | Few elements, each doing real work. Minimal ≠ empty: content density must still be high where it matters (case studies) |
| **Sophisticated** | Considered contrasts of scale, weight and rhythm; nothing obvious or default |
| **Typography-led** | Type is the primary visual material. Headlines are composed, not just set. The type system *is* much of the brand |
| **Editorial** | Layouts that read like a well-designed publication: hierarchy, captions, rhythm, deliberate asymmetry, image and text in dialogue |
| **Strong art direction** | Every page and case study has an intentional composition, not slotted into identical boxes |
| **Generous whitespace** | Space is used to create focus and pace. It must be designed, not just padding |
| **High-quality imagery** | Real work, shot or presented well. No stock photography of people at laptops |
| **Purposeful animation** | Motion explains, guides or reveals. If it does neither, it's removed |
| **Excellent responsive design** | Mobile is composed, not collapsed. Type and layout are re-art-directed per breakpoint |

## 3. Must avoid `[CONFIRMED]`

- Generic AI-agency aesthetics: dark backgrounds with purple/blue gradients, glowing orbs, particle fields, 3D blobs, "neural" line art.
- Generic templates and recognisable theme layouts (hero → 3 icon cards → logo strip → testimonial slider → CTA).
- Excessive gradients and glassmorphism.
- Repetitive card grids, i.e. the same rounded card repeated for services, work and posts.
- Decorative animation without purpose: parallax for its own sake, everything fading up on scroll, cursor trails, constant marquees.
- Fake clients, testimonials, logos, stats or case studies.

`[PROPOSED]` Also avoid:
- Emoji or icon sets as a substitute for content (generic line icons for each service).
- Oversized rounded "pill" buttons and default-looking component libraries.
- Custom cursors that replace the system cursor or hide affordances.
- Preloaders that delay content for brand theatre (a load sequence is acceptable only if it is near-instant and skippable).
- Scroll-jacking that breaks native scrolling, keyboard or trackpad behaviour.

## 4. Critical challenges to resolve in Phase 4 `[PROPOSED]`

1. **Minimal sites risk anonymity.** Many premium studio sites look interchangeable: black/white, big grotesk, lots of space. Minimal is the *setting*, not the *idea*. Imagyn needs **one ownable idea** (a typographic device, a compositional system, a motion signature, or a use of the name) that makes the site recognisable at a glance. `[CONFIRMED]` direction (§1, D-021) points at an answer to this: the frame (nav, type system, layout grid) stays restrained and minimal, while **portfolio content itself is allowed to be colourful and expressive** — the contrast between a quiet frame and loud work is itself a candidate for the ownable idea, rather than a single decorative motif. The specific execution is still a Phase 4 deliverable.
2. **Whitespace can't hide a thin portfolio.** Editorial layouts expose weak imagery. The art direction depends on the Phase 2 portfolio audit. If assets are uneven, plan for re-photography, mockups of real work, or fewer projects shown larger.
3. **Typography-led needs licensed type.** The look depends on typefaces. Premium retail fonts carry licence costs, and web licences are often priced by traffic. Font choice needs a budget decision (approval required). Excellent free/open options exist, but they are also widely used, which works against distinctiveness.
4. **Three pillars, one look.** Shopify and AI work must be presented with the same art direction as branding work. Product and storefront screenshots need consistent framing, background and scale rules.
5. **Imagyn Reviews inside the studio's visual system.** The product has its own brand. The agency site should present it in the studio's frame, the way a publication features a product, rather than adopting the product's styling.

## 5. Principles for the direction `[PROPOSED]`

### 5.1 Typography
- A deliberate pairing, or one family with real range, chosen for character, not familiarity.
- Fluid type scale with dramatic contrast between display and text sizes.
- Typesetting craft: tracking adjusted by size, optical sizes where available, proper quotes/dashes, hanging punctuation where feasible, no widows in headlines (managed with `text-wrap: balance`/`pretty` and manual breaks via the CMS).
- Text sizes and measure (line length ~60–75 characters) optimised for reading on case-study pages.
- Typeface selection: `[PENDING]` (Phase 4, using Adobe Fonts tools and wider research; licence budget needs approval).

### 5.2 Layout and grid
- A strong underlying grid (e.g. 12 columns desktop, 4–6 mobile; to be defined), broken intentionally for emphasis.
- Asymmetry and varied scale rather than repeated equal columns.
- Pages composed as **sequences of spreads**, with pace changing between dense and open moments.

### 5.3 Colour
- `[PENDING]` Palette depends on the identity decision ([03 §7](03-BRAND-POSITIONING.md#7-visual-identity-status)).
- `[PROPOSED]` Leaning: a restrained base (paper/ink tones) that lets project imagery provide colour, with at most one considered accent. Pure #000/#FFF only if intentional.
- Light/dark: `[PENDING]`. Recommendation: design one primary mode well. Add a dark mode only if it serves the work.

### 5.4 Imagery
`[CONFIRMED]` (D-021) Portfolio imagery is where the site's expressiveness lives: large, immersive project visuals, shown bigger and bolder than the restrained site chrome around them. A colourful or experimental project should be free to look colourful and experimental — the surrounding frame (nav, type, spacing system) does not change to match it, which is what keeps the overall identity cohesive. See [Porto Rocha](07-DESIGN-REFERENCES.md) for a verified example of expressive portfolio storytelling inside a consistent editorial frame.
- Project imagery: high resolution, colour-consistent, art-directed crops per breakpoint (managed via Sanity hotspot/crop).
- Product and storefront screens: shown in real use or in consistent, quiet frames. No glossy fake devices floating at angles.
- Studio photography: only if real, recent and well shot `[CONFIRM: availability]`.
- No AI-generated imagery presented as real work or real people.

### 5.5 Motion
Motion is part of the identity, so it gets a system, not ad-hoc effects.

| Use motion to | Example |
|---|---|
| Orient | Page transitions that keep spatial continuity (work index → case study) |
| Reveal hierarchy | Headline set in a sequence that follows reading order |
| Give feedback | Hover/focus states on links and work items |
| Add pace | Image reveals timed to scroll position, sparingly |

Rules:
- Each animation has a purpose written next to it in the design spec (produced with `design:design-handoff` in Phase 6).
- Shared easing and duration tokens (e.g. 3–4 durations, 2–3 easing curves).
- `prefers-reduced-motion`: reduce to opacity changes or none.
- Performance: animate `transform` and `opacity` only; no layout thrash; 60fps on mid-range mobile.
- Smooth-scroll libraries `[PENDING]`: use only if they don't break native behaviour or accessibility.

### 5.6 Responsive
- Design at mobile, tablet and desktop from the start, with typographic composition re-set per breakpoint, not scaled down.
- Touch targets ≥ 44px. Hover effects have non-hover equivalents.
- Test widths: 375 / 768 / 1024 / 1440 / 1920.

## 6. Phase 4 deliverables `[PROPOSED]`

1. 2–3 distinct creative routes, each with: concept statement, type pairing, palette, grid, a homepage opening composition, one case-study spread, a motion principle, and mobile versions.
2. Critique of each route against this document and the research in [07](07-DESIGN-REFERENCES.md).
3. Owner selects/refines one route → Gate G4.
4. Selected route documented here (sections 5.1–5.5 rewritten as `[CONFIRMED]`).

Format for routes: Figma or the Design artifact `[PENDING]`. See [DECISION-LOG](DECISION-LOG.md).
