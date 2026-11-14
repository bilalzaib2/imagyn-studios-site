# 11 — Design Specification (Incroy-led rebuild)

Last updated: 2026-11-12 · Status: **Approved by the owner 2026-11-12 (D-034). Phase B: homepage only, then stop for review.**
Decision record: [DECISION-LOG](DECISION-LOG.md) D-032 (reference hierarchy) · Garnier status D-033 · open items D-OPEN-22 to D-OPEN-26.

Design decisions below are `[CONFIRMED]` via D-034 unless tagged otherwise. Copy marked as draft and every `[CONFIRM]` fact stay unpublished until the owner confirms them.

---

## 0. What was actually inspected, and how

Being explicit, because earlier sessions over-claimed verification (D-027).

| Source | Method | Coverage |
|---|---|---|
| incroy.com (home, `/projects`, `/projects/gummbee`) | Real Chrome, **true 1440×900 viewport** via a local scaled-iframe harness, scrolled section by section; DOM `getComputedStyle` for type; native ~406px mobile tab | Home fully; work index; one case study. `/process`, `/about`, `/contact` **not** inspected. Menu overlay **not** opened |
| wearedirect.co/services | Native ~406px mobile tab + full text/structure extraction. Desktop framing is blocked (`X-Frame-Options: SAMEORIGIN`) | Full content architecture; mobile layout only. **Desktop layout not seen** |
| awwwards MCP | Connected, but every capture tool fails: Playwright is not installed. Not installed this session (global install, unrequested) | None |
| Headless Chrome full-page capture | Tried; both sites reveal content on scroll, so captures came back near-blank | Not usable |
| Portfolio assets | Every file in the folders below opened and viewed as contact sheets | Complete |

**Addendum, 2026-11-12 (after approval, D-034).** Playwright 1.49.1 was installed in the session scratchpad only (not `package.json`) and used for real 1440×900 headless captures with slow scrolling:
- **Incroy navigation**: the 3×3 dot icon (40px, top right) expands on click into a rounded card (28px radius, ~344×452px) in the brand colour, with links stacked at 32px (Home, Work, Process, Who are we?, Contact, Book a call), the current page marked with a small bullet, contact icons at the bottom, and the page behind dimmed. Imagyn translation: the same expanding card in `ink`, used **below 1024px only**; desktop keeps visible links (§5.1, D-021).
- **Incroy `/process`**: H1 with accent phrase, then a tabbed accordion of four numbered steps on the left (the active step fills with colour and shows its paragraph) and a media panel on the right that swaps per step. **`/about`**: H1 with accent, a long single-column letter in Inter, signed. **`/contact`**: "Let's *chat*" with oversized borderless inputs, a coloured "Reach us on any of these" panel, then the shared CTA panel. **Footer** (all pages): large logo left, a one-line descriptor, then two link columns (pages; contact in muted colour).
- **Direct `/services` at 1440 (desktop now seen; the earlier limitation is resolved)**: each capability is a **stacked sticky panel** that pins as the next one slides over it. Within a panel: `01 / BRANDING` mono label top left, large two-line title right; left column "Your brand direction" + paragraph + Timeline / Investment; right column a hairline-numbered service list (01–05); then a row of four images ending in a coloured "Start Project +" tile. After the panels: "Our Project Journey" with oversized `01 02 03 04` tab numerals, "Why Direct?" as lettered A–D colour tiles, a two-column FAQ, then a black "Let's go the Direct way" CTA and footer. Timeline/Investment figures are Direct's business facts and are **not** carried over (D-034: no invented prices or timelines).

---

## 1. Audit summary

### 1.1 Codebase
Next.js 16.4.5 / React 19.3 / Tailwind v4 / TypeScript. 12 routes, 27 components, tokens in `src/app/globals.css`, content in `src/lib/content.ts` (Sanity not wired). No git commits yet. Current font is **Nunito**, after the owner's 2026-11-10 request for a rounded sans. Current reference basis is Oscar (D-022/D-031). This brief replaces that basis.

### 1.2 Skills and tools (verified 2026-11-12, per D-018)

| Requested | Status | Use in Phase B |
|---|---|---|
| Impeccable | **Now installed project-locally** at `.claude/skills/impeccable`, with Edit/Write/Stop hooks in `.claude/settings.local.json`. Appears in the live skill list. This supersedes D-016 | Critique and polish passes on every page |
| Emil Kowalski skills | Live in `.claude/skills/` (`animate`, `choreograph`, `review-animations`, `improve-animations`, `emil-design-eng`, …) | Motion build and review |
| Taste Skill (`design-taste-frontend`), Oil UI, Brand Identity | Present **only** in `.agents/skills/`. Not registered with Claude Code, so they can't be invoked. They can be read as reference | Read-only reference, if useful |
| Anti-slop set (`deslop-ui`, `no-slop-ui`, …) | Live | Run the scanner before every hand-off |
| awwwards MCP | Connected, capture tools broken (no Playwright) | Only if the owner approves installing Playwright |
| inspo MCP | Available | Not needed. The references are fixed |

### 1.3 Portfolio assets. **None of the three are in the project yet**

They live in `~/Downloads/IMAGYN_PORTFOLIO/`, outside the repo. `public/work/` currently has only reduced copies of PGE (4 images) and G3IT (6 images, under `group-three`).

| Project | Folder(s) | Files | Resolution | Notes |
|---|---|---|---|---|
| **Garnier** | `garnier/` | 8 mockups | 1600–5000px | Packaging trio, glass bottles, retail wobbler, storefront sign, façade sign, exhibition stand, 2 billboards. Mint/green system |
| **PGE Smart Tech** | `pg/` (JPG), `pge/` (PNG duplicates), `PGEWF/` (4 web crops) | 20-page brandbook | 2953×2079 | Cover, logo system, gradient key visuals, palette (True Blue `#106AAC`, Moonstone `#4EB0B9`, Black), type (Newblack), app icon, glass signage, lanyard, screen, business cards, hanging sign |
| **G3IT (Group Three)** | `untitled folder/` (23-page brandbook), `g3it/` (PNG + 5 mockups), `g3it_portfolio/` (12 artboards), `web/g3it/` (8 crops) | ~60 files, many duplicates | Up to 8000×4500 | Grid-construction wordmark, palette (Off White, Strong Cyan, Very dark cyan), Zero Sans type, signage, tote, business cards, poster, window graphics, desktop site mockup |

Asset risks (each needs handling, not a guess):
- **Garnier is a self-initiated rebranding concept.** `[CONFIRMED]` by the owner on 2026-11-12 (D-033, resolving D-OPEN-21): it is Imagyn's own independent work, not commissioned by Garnier or L'Oréal. It is **included and featured prominently**, always with a visible "Self-Initiated Rebranding Concept" label and a non-affiliation disclaimer. Full treatment in §7.2.1. This reverses the 2026-11-09 exclusion recorded in `src/lib/content.ts`; that code comment gets updated in Phase B.
- `Garnier Mockup 9` contains a **Nike billboard**, another brand's trademark. **Excluded** (owner-confirmed).
- `Garnier Mockup 10` is only 1600×1200, too small for full-width or bleed. It is used **only in a half-width `pair` slot** (≈720px displayed at 1440, so the 1600px source still covers 2× density). Any slot it can't fill sharply is left out rather than upscaled.
- PGE business-card mockups (pages 17–18) show a person's name and a phone number. Crop them out or confirm they're fine to show.
- G3IT artwork contains the client's own marketing line ("2 million users run their business with G3"). That's fine inside their artwork. **Never** repeat it as an Imagyn claim.
- The G3IT file named `ngrok_recovery_codes-20.png` is actually a brand page; I checked it. Two more files with the same pattern sit at the portfolio root. I didn't open them and won't copy them.
- Years ("2025") already in `content.ts` are unconfirmed → `[CONFIRM]`.

---

## 2. What Incroy actually does (evidence → principle → Imagyn translation)

| Incroy (observed) | Principle we take | What we do NOT take, and why |
|---|---|---|
| Neo-grotesk (Suisse Int'l **Book 400**), very tight tracking (−0.055em), black on pure white; Inter body | Hierarchy from size and tracking, not weight. One quiet voice | The font file itself (licensed) |
| One or two words per headline swapped into a **display serif** (Blaak) in brand colour: "be *your last*", "Ready to *get started?*" | A typographic accent device, used once per section at most | Their purple |
| Hero: left-aligned 3-line statement (~64px at 1440), short paragraph, two small pill buttons; animated dot field on the right | Type-led hero with a quiet visual on the right | Client-logo strip under the hero (Imagyn has no approved logos, §6.3) |
| **Centred scroll statements** (~78px) revealed word by word as you scroll, followed by small artefacts sliding in around them | One of our two signature motions | Their chat-bubble/meme collage |
| **Full-bleed colour band with convex curved top edge**, a scene change into the "what we do" copy | The second signature device | Purple fill → ours is ink black |
| Work on the homepage: horizontal row of 16:10 media cards, **~7px radius**, caption row underneath (name left, one-line descriptor right) | Image-led cards with a caption row | Website-screenshot thumbnails (our work is identity, so imagery is photographic/mockup) |
| `/projects`: **dark page**, statement H1, 2-column grid of the same cards | Dark work index | — |
| Case study: big title; intro left; **"Details" meta table** right (Design, Colour palette swatches, Branding, URL, Industry, Date, Built with); then a framed media viewer; then more projects | Our case-study header, almost one to one in structure | Fields we can't truthfully fill |
| Process section: centred "We keep it *simple*" + pill → testimonials | Process as a short, confident moment | Testimonials and star ratings (none exist, §6.3) |
| CTA: contained, rounded panel on a pale tint, centred heading + paragraph + pill | Contained CTA panel | Lavender radial glow (CLAUDE.md §5 bans glows and gradients) |
| Header: logo + dot-grid menu icon only | Minimal header | Hiding all nav behind an icon on desktop (see §5.1) |
| Quiet footer: logo, one-liner, page links, contact links with copy-to-clipboard | Same rhythm | Floating chat/podcast/AI widgets |

**Challenge to the brief.** Incroy's personality is purple, playful and conversational ("How C-weet it is"). Three of its signature traits (the purple, the glow, the purple-blue look) are on CLAUDE.md's banned list as the generic "AI agency" aesthetic. Copying them would undo the reason for the rebuild. So this spec takes Incroy's **structure, rhythm, type behaviour and motion**, and keeps Imagyn's own palette: monochrome, like the Imagyn cover artwork, with colour coming from the projects themselves. Garnier mint, PGE blue and G3IT teal give the site its colour. The frame stays black and white.

Direct is used only for the **Services page architecture** (§7.3), drawn in the Incroy-derived system.

---

## 3. Sitemap

```text
/                         Home
/work                     Work index (dark)
/work/[slug]              Case study — garnier · pge-smart-tech · g3it · (+ existing real projects)
/services                 Services (Direct architecture)
/studio                   About / Studio
/contact                  Contact
/work/imagyn-reviews      Imagyn Reviews feature (existing route, restyled; links out)
/privacy, /terms          Kept, restyled
/insights                 Kept as a route; removed from navigation (thin, D-OPEN-10)
```
The three `/services/[slug]` pillar pages fold into anchors on `/services` (`#branding-design`, …), with 301 redirects. Direct runs one long capabilities page, and three near-empty sub-pages weaken the site. → **D-OPEN-24.**
Slug change: `/work/group-three` → `/work/g3it` (301). PGE becomes `/work/pge-smart-tech` (301 from `pge-smarttech`).

---

## 4. Design system

### 4.1 Typography → **D-OPEN-22**

| Role | Proposed | Why |
|---|---|---|
| Primary (everything) | **Host Grotesk** (Google Fonts, OFL, self-hosted via `next/font`), weights 400/500 | The nearest free match to Suisse Int'l Book's neutral, slightly squared neo-grotesk. Less overused than Inter, Geist or Space Grotesk |
| Accent words | **Gloock** (OFL), upright, 400 | Same job as Incroy's Blaak: a soft, high-contrast display serif. Upright, not italic. Instrument Serif italic was ruled out as today's most common AI-site cliché |
| Paid upgrade (optional) | Suisse Int'l from Swiss Typefaces | Licence cost. **Not purchased** without approval |

**This conflicts with the owner's 2026-11-10 request for a rounded sans (Nunito).** Nunito's rounded terminals can't produce Incroy's crisp, tight look, so I recommend replacing it. I'll show both side by side in the first homepage screenshot so the owner can decide on evidence.

Type scale (fluid `clamp()`, values for 375 → 1440):

| Token | Size | Line height | Tracking | Use |
|---|---|---|---|---|
| `statement` | 44 → 80px | 1.04 | −0.05em | Centred scroll statements |
| `display` | 40 → 68px | 1.06 | −0.05em | Hero, page H1s |
| `h2` | 30 → 48px | 1.1 | −0.04em | Section headings |
| `h3` | 22 → 28px | 1.2 | −0.03em | Card/case titles, service names |
| `body-lg` | 18 → 20px | 1.45 | −0.01em | Intros |
| `body` | 16px | 1.5 | −0.005em | Running text |
| `small` | 14px | 1.45 | 0 | Captions, meta labels |
| `micro` | 12px | 1.4 | 0 | Legal |

Weight is 400 throughout and 500 only for UI labels. No uppercase tracked micro-labels, per the owner's D-028 correction.

### 4.2 Colour
| Token | Value | Use |
|---|---|---|
| `paper` | `#FFFFFF` | Default ground |
| `paper-2` | `#EEEEEC` | CTA panel, Details table, placeholder ground (cool grey, from the Imagyn cover) |
| `ink` | `#0B0B0B` | Text, dark band, work index, primary pill |
| `ink-2` | `#5C5C5A` | Secondary text (7.0:1 on white) |
| `ink-3` | `#8C8C89` | Meta labels only, never body (3.4:1 → large text or non-essential labels only) |
| `line` | `#E2E2DF` | Hairlines |
| `line-dark` | `rgba(255,255,255,.14)` | Hairlines on ink |

No accent hue. Gloock accent words take `ink-2` on white and `paper` at 70% on ink. Contrast comes from typeface change, not colour. This is deliberately stricter than Incroy.

### 4.3 Grid and spacing
- 12 columns. Container max 1440px. Side margin `clamp(20px, 6.6vw, 96px)` (Incroy measures ~96px at 1440). Gutter 24px (16px mobile).
- Section rhythm: `clamp(96px, 14vw, 200px)` between major sections, half that within a section. Incroy is very airy, so we match that.
- Radius: `media` 8px · `panel` 24px · `pill` 999px. Nothing else is rounded.

### 4.4 Imagery treatment
- Cards are 16:10, `object-fit: cover`, with crops chosen **per image** (a `focal` x/y per asset in content), never centre-default.
- Full-bleed case-study images use 16:9 or native ratio. Brandbook *pages* (logo, palette, type) are shown **whole** (`contain`) on `paper-2`, never cropped through.
- Delivery: originals resized offline to ≤2880px long edge, JPEG q80 / WebP, into `public/work/<slug>/`, then served through `next/image` with explicit `sizes`. Source PNGs of 7–22 MB are not committed.

---

## 5. Global components

### 5.1 Header
Logo (existing `public/brand/logo-black.svg` dot-grid mark + wordmark) on the left. On the right at ≥1024px: `Work · Services · Studio` as 15px text links plus a small ink pill, `Start a project`. Below 1024px: a dot-grid menu button (3×3 dots, a nod to both Incroy and Imagyn's own dot-built logo) opens a full-screen overlay with large type links.
*Deviation from Incroy, on purpose:* Incroy hides all nav behind the icon. D-021 requires the capabilities to be discoverable straight from navigation, and the enquiry goal needs a visible CTA. The header turns solid white once you scroll past 40px. It does not hide on scroll.

### 5.2 Buttons
Pills, 40px high, 14/500 text, 18px horizontal padding. `primary` is ink fill with paper text. `secondary` is a 1px ink outline. Optional leading 16px icon. Hover lightens the background 8% and nudges the arrow 3px right over 180ms. Focus is a 2px ink ring with 3px offset.

### 5.3 Project card
16:10 media, 8px radius, then a 12px gap, then a caption row: **name** (16/500) left, discipline (16/400, `ink-2`) right. Hover: image scales to 1.03 over 600ms `cubic-bezier(.16,1,.3,1)`, and the caption name gains an arrow. Placeholder variant: stock image with a persistent ink pill overlaid, `PLACEHOLDER — PROJECT TBC`, plus `placeholder: true` in content (§8).

### 5.4 Footer
White. Logo and a one-line statement on the left. Two columns on the right: pages, and contact (email with Incroy-style click-to-copy; socials only once confirmed). Hairline, then legal and ©. No newsletter: `FooterSignup` has no delivery service behind it.

---

## 6. Homepage. Section by section (built first)

| # | Section | Composition (1440) | Mobile (375) | Reference |
|---|---|---|---|---|
| 1 | **Hero** | Cols 1–7: `display` statement over 3 lines with one Gloock accent phrase. Headline `[PENDING]` (D-012); working draft "Design that builds *memorable brands.*", taken from the owner's own cover artwork. 20px intro (≤40ch) naming the three pillars. Pills: `See the work` / `Start a project`. Cols 8–12: the **Imagyn dot mark rebuilt as a dot field**, which softly brightens around the cursor | Statement 40px, mark sits under the copy at 60% scale | Incroy hero |
| 2 | **Scroll statement** | Centred `statement`, word-by-word opacity reveal on scroll: e.g. "Most brands are designed to fit in." Then three real project crops (Garnier façade, PGE glass sign, G3IT tote) slide in at offset positions, the way Incroy's artefacts do | Images stack under the text | Incroy "What in the world wide web…" |
| 3 | **Ink band** | Full-bleed `ink` band, top edge convex, curve flattening as it scrolls in. Centred Gloock line ("That's where *we* come in" equivalent, copy `[PENDING]`), then a 3-paragraph studio statement in 18px paper text, centred column of 560px | Same, curve shallower | Incroy purple band |
| 4 | **Selected work** | `h2` "Selected work" left, `All work` pill right. **Garnier full width** (16:9, `Mockup 3`, 5000px source, the strongest photographic image of the three), then **G3IT + PGE Smart Tech** side by side at 50/50. Garnier's caption row reads *Garnier* · *Self-initiated rebranding concept* in the right-hand slot where the others show their discipline, so the label goes with the card wherever it appears. Not a uniform carousel: varied scale reads more art-directed for three projects | Single column, all 4:5 crops; same caption label | Incroy "Sites for sore eyes" |
| 5 | **Capabilities** | Direct-style index: three full-width rows separated by hairlines. Each row: `01` small number, pillar name in `h2`, one-line description, 4–5 services in a hairline list on the right, and a link. **Branding & Design comes first** and its row is taller | Rows stack, service list collapses under the name | Direct capabilities (in Incroy type) |
| 6 | **Imagyn Reviews** | Two columns. Left: "Our own product" label, `h2`, 2 sentences (only `[CONFIRMED]` facts, §6.4 of doc 04), external-link pill. Right: product screenshot in a browser-frame (Incroy's case-study viewer) | Stacked | Incroy media viewer; D-015 |
| 7 | **Approach** | Centred "We keep it *simple*" heading, then four steps in a row (number, title, two lines). Replaces Incroy's testimonials, which we can't use | Horizontal swipe, with scroll-snap | Incroy process heading |
| 8 | **CTA panel** | Contained `paper-2` panel, 24px radius, centred `h2` with accent, a paragraph, ink pill `Start a project`, and the email with copy-to-clipboard | Full width minus margins | Incroy "Ready to get started?" |
| 9 | Footer | §5.4 | | |

Removed from the current homepage: `Manifesto`, the three `PillarFeature` blocks (replaced by #5), `InsightsTeaser`.

---

## 7. Other pages

### 7.1 Work index `/work`. Dark
`ink` page with the header inverted. H1 `display` in paper with an accent phrase. One-line intro. Filter as text tabs: All · Branding & Design · Shopify & Commerce · AI & Products. Cards follow in a **2-column grid**: the three priority projects first (G3IT, PGE, Garnier), then the other real projects (Afterhours, Fachwelt, Earthline, Satrang, Imagyn Reviews), then labelled stock placeholders only where a pillar would otherwise be empty. Every 5th row breaks to a single full-width card to stop the grid feeling templated.

### 7.2 Case study `/work/[slug]`
1. **Header**: `display` title. Intro on the left (cols 1–6, `body-lg`). **Details** table on the right (cols 8–12): Client · Discipline · Services · Colour palette (real swatches with hex from the brandbook) · Typeface · Year `[CONFIRM]`. Rows that can't be filled truthfully are left out, never filled with a guess.
2. **Hero media**: full-container 16:9.
3. **Sequence** built from modules: `full` (container-width image) · `bleed` (edge-to-edge) · `pair` (two images, 50/50 or 7/5) · `page` (a whole brandbook page on `paper-2`) · `palette` (swatches as large blocks) · `text` (short narrative paragraph, only from what the assets show).
4. **Next project**: full-width card for the next of the three, plus a CTA.

#### 7.2.1 Garnier: self-initiated concept treatment `[CONFIRMED]` (D-033)
- **Label**: "Self-Initiated Rebranding Concept", shown directly under the H1 in `body-lg`. Not a small badge. It is part of the page's opening statement.
- **Disclaimer**, in full, at the top of the Details table and repeated in small text after the final image (draft wording, owner to approve):
  > Self-initiated rebranding concept by Imagyn Studios. Not commissioned by, affiliated with, or endorsed by Garnier or L'Oréal. Garnier is a trademark of its respective owner.
- **Details table**: the `Client` row is replaced by `Project type: Self-initiated concept`. No year, scope or outcome is implied. The rest of the table (palette, typeface) is filled only from what the mockups show.
- **Everywhere else Garnier appears** (homepage card, work index, next-project card, `<title>`, Open Graph text): "Self-initiated rebranding concept" travels with the name. Page title: `Garnier — Self-initiated rebranding concept | Imagyn Studios`.
- **Structured data**: `CreativeWork` with `creator: Imagyn Studios`, and **no** `sponsor`, `funder` or client fields.
- **Artwork preservation** (applies to all three projects, stated here because Garnier carries the most risk): no recolouring, filters, overlays or retouching of the mockups. Crops frame the scene only and never cut through a logo, packaging label or typography. Captions and labels sit outside the image, never on top of the artwork. `Mockup 1` (square) is shown at its native 1:1 ratio, not cropped to 16:9.

Proposed sequences (files chosen after viewing every asset):

| G3IT | PGE Smart Tech | Garnier (all images at native ratio or framing-only crops, §7.2.1) |
|---|---|---|
| Hero: signage mockup (`g3it/13.jpg`) | Hero: gradient wordmark (`pg/PGE_brandbook-12`) | Hero: façade sign (`Mockup 7`) |
| page: grid construction (`brandbook-05`) | pair: emblem dashed + gradient (`-13`) / app icon (`-14`) | full: packaging trio (`Mockup 1`, native 1:1) |
| bleed: window graphics (`16.jpg`) | palette: True Blue / Moonstone / Black | pair: glass bottles (`Mockup 3`) / wobbler (`Mockup 5`) |
| palette: Off White / Strong Cyan / Very dark cyan | page: Newblack type (`-11`) | bleed: storefront (`Mockup 6`) |
| pair: tote (`14.jpg`) / cards (`15.jpg`) | bleed: glass signage (`-15`) | pair: exhibition stand (`Mockup 4`) / billboard (`Mockup 10`, half width only) |
| page: Zero Sans (`brandbook-12`) | pair: lanyard (`-16`) / screen (`-17`) | text: disclaimer (§7.2.1). `Mockup 9` excluded (Nike billboard) |
| full: poster (`17.jpg`) | page: hanging sign (`-20`) | |
| page: brand collage (`g3it_portfolio/Artboard 4`) | | |

### 7.3 Services `/services`. Direct architecture, Incroy look
1. H1 "Our capabilities" with an accent word, plus a one-line intro.
2. **Three numbered capability blocks**: `01 — Branding & Design`, `02 — Shopify & Digital Commerce`, `03 — AI & Digital Products`. Each has an `h2`, a sub-line (the "Your brand direction" pattern), a paragraph, a hairline-numbered service list (only `[CONFIRMED]` services from doc 04), 1–2 related project images, and a block CTA ("Start a branding project"). Block 03 contains an **Imagyn Reviews** sub-feature, not a fourth pillar. Number labels are sentence case in the body font, not Direct's uppercase mono, per D-028.
3. **Process**: four tabbed steps (Direct), each with an "In this phase" list. Real, owner-confirmed steps only. The draft is the existing Discover/Define/Design/Deliver, which docs/05 itself calls generic, so it needs owner wording.
4. **Principles**: lettered A–D (Direct's "Why us"), written from the confirmed positioning (doc 03).
5. **FAQ** accordion (`<details>`, keyboard-native). **Only questions the owner answers.** Direct's pricing, timeline and project-load answers are business facts I can't invent → **D-OPEN-25**.
6. CTA panel (shared).

### 7.4 Studio `/studio`
Hero statement. Then an ink band with the studio philosophy (design-first across three pillars). Then "How we work" principles. Then "What we make" as a compact pillar list. Then an Imagyn Reviews mention, and the CTA. **No founder name, team, photos, location, history or year counts** until doc 01 §2 is confirmed. Note: the current `siteMeta.description` already says "based in Pakistan", which is unconfirmed (D-OPEN-03).

### 7.5 Contact `/contact`
`display` heading ("Have something worth designing?"). Two columns: the form on the left (name, email, company, pillar chips as multi-select toggles, message, budget band only once D-OPEN-05 is answered); the email (click-to-copy), a response-time line `[CONFIRM]` and a short "what happens next" on the right. Form delivery is still `[PENDING]` (no paid service without approval). Until then the form keeps its current behaviour.

---

## 8. Motion

| Motion | Where | Spec | Reduced motion |
|---|---|---|---|
| Word reveal | Scroll statements, ink band line | Each word goes from opacity .15 to 1 as it crosses 80%→40% of the viewport. CSS `animation-timeline: view()` where supported; IntersectionObserver stepped fallback | Full opacity, no animation |
| Curved band | Ink band top edge | `border-radius` 50%/120px → 0 tied to scroll progress | Static, gentle curve |
| Artefact slide-in | Section 2 images | translateY 40px → 0, opacity 0 → 1, 600ms, 80ms stagger | Shown in place |
| Media hover | Cards | scale 1.03, 600ms ease-out; arrow 3px | Arrow only |
| Dot field | Hero mark | Dots within 120px of the cursor go 1 → 1.4 scale, 240ms; idle when off-screen; touch = static | Static mark |
| Page load | Hero | Lines rise 24px, 600ms, 60ms stagger, once | None |

**No motion library** to start with: CSS plus about 1 KB of client code. GSAP/Motion only if a later interaction can't be done without it. This closes D-OPEN-17 for now. No scroll hijacking, no smooth-scroll library, no custom cursor.

---

## 9. Content model changes

`Project` gains `focal?: {x,y}` per image, a `projectType: "client" | "self-initiated"` field (`"self-initiated"` renders the label and disclaimer from §7.2.1 in every place the project appears; Garnier is the only one at launch), `palette?: {name,hex}[]`, `typeface?: string`, and `modules[]` replacing the flat `gallery`. Placeholder projects keep `placeholder: true`, a visible `PLACEHOLDER — PROJECT TBC` label, and a `stockSource` field linking to the `public/stock/SOURCES.md` row. Stock is never mixed into a real project's gallery.

---

## 10. Component inventory

| Keep (restyle) | Rebuild | Remove |
|---|---|---|
| `Container`, `Section`, `Logo`, `Breadcrumbs`, `ProjectImage`, `ContactForm` (logic), `WorkFilter` (logic), `cn`, types, `sitemap`/`robots`, JSON-LD | `Nav`, `Hero`, `Footer`, `Button` → pill, `ProjectCard`, `SelectedWork`, `WorkGrid`, `CaseStudyGallery` → module renderer, `ContactCta` → `CtaPanel`, `PillarsGrid`/`PillarFeature` → `CapabilityIndex`, `Approach` → `Process`, `Reveal` → `WordReveal` + `InView` | `Manifesto`, `InsightsTeaser` (from home), `FooterSignup`, `ImagePlaceholder`, `PillarHighlight`, `PillarProcess`, `EngagementModel` (merged into Services/Studio) |
| New: `InkBand`, `DotMark`, `DetailsTable`, `MediaModule`, `BrowserFrame`, `Faq`, `CopyEmail` | | |

---

## 11. Phase B order and QA
1. Copy and resize the selected assets into `public/work/{g3it,pge-smart-tech,garnier}/`.
2. Tokens, fonts, primitives, header, footer.
3. **Homepage.** Screenshots at 375 / 768 / 1024 / 1440 / 1920 (real tab plus the scaled-iframe harness), compared side by side with Incroy. Impeccable critique. Iterate until the owner approves.
4. Work index, the 3 case studies, Services, Studio, Contact.
5. Per page: `npm run build`, lint, typecheck, `deslop-ui` scan, `review-animations`, keyboard pass, reduced-motion pass, all five breakpoints.

---

## 12. Open decisions for the owner

| ID | Question | Recommendation |
|---|---|---|
| ~~D-OPEN-21~~ | **RESOLVED → D-033.** Garnier is a self-initiated rebranding concept; it is included, featured prominently, and labelled with a non-affiliation disclaimer (§7.2.1) | Remaining owner action: approve the disclaimer wording |
| D-OPEN-22 | Typeface: Host Grotesk + Gloock instead of Nunito? | Yes. Decide from the first homepage screenshot |
| D-OPEN-23 | No accent colour (monochrome frame, colour from the work) instead of Incroy's purple? | Yes. Purple is on the banned list |
| D-OPEN-24 | Fold the three service sub-pages into one `/services` page with anchors and redirects? | Yes |
| D-OPEN-25 | FAQ answers, process wording, response time, years per project | Owner to supply. Sections ship only with real answers |
| D-OPEN-26 | Install Playwright so the awwwards MCP can capture and compare? | Optional. The iframe harness is enough for Incroy |
