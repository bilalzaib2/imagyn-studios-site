# 07 — Design References

Last updated: 2026-10-30 · Related: [06 Creative Direction](06-CREATIVE-DIRECTION.md) · [10 Roadmap](10-PROJECT-ROADMAP.md)

> **Status: research not yet conducted.** This document is a framework. The reference log (§6) is intentionally empty. Entries are added only after a site has actually been visited and analysed in Phase 3. Never add references from memory, and never record observations that weren't made first-hand.

---

## 1. Purpose

Research exists to extract **principles** that Imagyn can make its own. It is not for choosing a site to imitate.

`[CONFIRMED]` Take inspiration from design principles. Never copy websites, layouts, components, copy or motion sequences.

## 2. Research questions

1. How do the best independent studios signal premium quality **without** relying on client logos or statistics?
2. How do studios that offer design **and** technology present both without looking like generalists?
3. How do they present Shopify/e-commerce work so it reads as design, not just development?
4. How do studios present an owned product alongside client work?
5. Which typographic and editorial techniques create a distinctive identity, and which have become clichés?
6. What do award-recognised sites do with motion that is genuinely purposeful? And which effects have become noise?
7. How do strong case studies balance narrative, imagery and outcomes?
8. What do enquiry flows look like on studios that position themselves as premium?

## 3. Categories to research `[PROPOSED]`

| # | Category | Why |
|---|---|---|
| R1 | Independent design studios, typography-led | Core benchmark for craft and positioning |
| R2 | Studios that design **and** build (design-led tech studios) | Closest to Imagyn's model |
| R3 | Shopify/commerce specialists with strong design | Pillar B presentation |
| R4 | Studios with owned products | Imagyn Reviews presentation |
| R5 | Editorial and publication sites | Layout, type and pacing (outside the agency bubble) |
| R6 | Type foundries and specimen sites | Typographic ambition, specimen layouts |
| R7 | Award-recognised portfolio sites | Motion and interaction benchmarks, to be reviewed critically — use the `awwwards` MCP for nominee data and motion-DNA extraction |
| R8 | **Anti-references** | Generic AI-agency and template patterns to avoid explicitly |

Aim for 4–6 references per category, quality over quantity, and at least two from outside the agency world.

## 4. Tools and method

| Tool | Use |
|---|---|
| `inspo` MCP | Visual reference archive of real production sites: screenshots, palettes, fonts, page structure. Structured search by style/industry/vibe/type class; `get_design_system` to measure real tokens; `compare` to triangulate patterns across 2–4 sites; curated collections (e.g. "Editorial Layouts") as starting points |
| `awwwards` MCP | **Separate tool from `inspo`** — award nominee data by year/category, site audits (accessibility, performance, structure), motion-DNA extraction and site comparisons. Use for R7 (award-recognised sites) and for the motion research behind [06 §5.5](06-CREATIVE-DIRECTION.md#55-motion) |
| Browser (Chrome / built-in) | Visit live sites to study motion, scroll behaviour, responsiveness and performance. Screenshots alone can't capture motion |
| `deep-research` skill | Competitive landscape and positioning research (multi-source) |
| WebSearch | Facts: who is behind a site, what the studio offers |

**Caution (`inspo` only):** The `inspo` MCP offers ready-made reference components (JSX) and a fixed vocabulary of "macrostructures". Use them only to **describe and measure**, never as building blocks, never copied into the codebase, and never as the design direction itself.

**Method for each reference**
1. Visit the live site on desktop and mobile.
2. Capture screenshots of key moments, stored outside Git or in a research board `[PENDING: location]`.
3. Fill in the evaluation template (§5).
4. Write down the **principle** behind what works, in Imagyn's terms.
5. Note what to avoid.

## 5. Evaluation template

Copy this block for each reference:

```markdown
### REF-XXX — [Site name]
- URL:
- Category: R1–R8
- Date visited:            Visited by:
- Devices checked:         desktop / mobile
- Screenshots:             [link]

**Positioning:** how does it describe itself in one sentence?
**Typography:** faces (verified via inspection), scale contrast, setting quality
**Layout/grid:** structure, use of asymmetry, whitespace, density
**Imagery:** treatment of work, consistency, framing
**Motion:** what moves, why, quality; reduced-motion support?
**Navigation & IA:** structure, work presentation, filters
**Case studies:** structure, depth, how outcomes are shown
**Enquiry/CTA:** how they convert
**Performance/accessibility (quick check):** obvious issues?

**Principle to take (in our own words):**
**What to avoid / cliché risk:**
**Relevance to Imagyn (1–5):**
```

Scoring criteria (1–5): distinctiveness · typographic craft · art direction · purposeful motion · case-study quality · clarity of offer · mobile quality · performance.

## 6. Reference log

`[CONFIRM]` **Tool note (2026-11-07):** the `awwwards` MCP was not connected in this research session (verified per the tool-verification rule, [CLAUDE.md §11](../CLAUDE.md)) — it was available in an earlier session but is not something to assume available later. R7 (award-recognised sites) and R6 (type foundries) below are therefore sourced from `inspo` only, not yet live-visited, and are listed as candidates rather than full `REF` entries. Re-run with `awwwards` once reconnected for proper nominee/motion-DNA data.

Twelve references below were visited live (desktop, Claude in Chrome) on 2026-11-07 and are genuine first-hand observations, each with an honest note on what wasn't tested (motion, mobile reflow, performance) rather than a guess.

- `REF-001`–`004`: this session's general Phase 3 research pass.
- `REF-005`–`006` (Build in Amsterdam, Porto Rocha): added the same day as part of the confirmed creative-direction basis ([06 §1](06-CREATIVE-DIRECTION.md#1-confirmed-creative-direction-premium-expressive-minimalism-confirmed), D-021).
- `REF-007`–`012` (Oscar, Muse, Miles Everett, Morillas, Thirstcraft, Eleveight): added later the same day, superseding the prior reference hierarchy (D-022). **Oscar (REF-007) is the primary, locked design blueprint.** Muse, Build in Amsterdam and Porto Rocha remain valid "previously approved" references informing tone, not structure. Miles Everett, Morillas, Thirstcraft and Eleveight each have one named, specific role — see [06 §1](06-CREATIVE-DIRECTION.md#1-confirmed-creative-direction-premium-expressive-minimalism-confirmed) for the full hierarchy table.

### REF-001 — 14islands (Stockholm)
- URL: https://14islands.com
- Category: R2 — studios that design **and** build (closest structural analog to Imagyn)
- Date visited: 2026-11-07 · Visited by: Claude (this session)
- Devices checked: desktop only — a mobile viewport resize was attempted but the automated browser did not reliably reflow to a mobile layout, so mobile behaviour is **not verified** and needs a manual follow-up check
- Screenshots: captured in-session, not stored in the repo

**Positioning:** "Design & Technology" — "We craft digital products and brands" (self-description in the hero).
**Typography:** Two-word stacked headline, "Design" / "&" / "Technology", at extreme scale; the ampersand alone is muted gray and vertically offset — a single varied element inside an otherwise uniform, massive typographic lockup.
**Layout/grid:** Minimal top nav, large open whitespace above the headline, then an organic "blob"-shaped full-bleed media container (video/image) that breaks the rectangle — the one non-grid shape on an otherwise Swiss-strict page.
**Imagery:** Dark, abstract content inside the blob shape; the work grid below uses dark UI-mockup cards, not glossy device mockups.
**Motion:** Not conclusively tested — the blob shape appeared at two different scroll depths, consistent with either a long hero section or an animated/looping element, but no interaction was confirmed first-hand.
**Navigation & IA:** `Work · Services · Culture · Journal · AI · Contact` — "AI" has its own top-level nav slot, sitting as a co-equal with Work/Services/Culture rather than buried in a sub-menu.
**Case studies:** Not opened this pass.
**Enquiry/CTA:** "Contact" in nav only; no CTA button in the hero itself.
**Performance/accessibility (quick check):** Not tested.

**Principle to take (in our own words):** An "ownable idea" (CLAUDE.md §3 R1) doesn't need to be loud — one distinctive shape breaking an otherwise rigid grid can be the whole signature. For Imagyn this suggests looking for one recurring device (a shape, a crop, a typographic tic) rather than several competing ones.
**What to avoid / cliché risk:** The ampersand-as-connector lockup is built for exactly two words ("Design & Technology"). Imagyn's three pillars mean this specific device can't be copied directly — it's evidence of a *method*, not a template to reuse.
**Relevance to Imagyn (1–5):** 5 — the closest real-world structural match to "design-first studio that also builds technology" found in this pass.

### REF-002 — Hyper Effekt (Poland)
- URL: https://hypereffekt.com
- Category: R3 — Shopify/commerce specialists with strong design
- Date visited: 2026-11-07 · Visited by: Claude (this session)
- Devices checked: desktop only
- Screenshots: captured in-session, not stored in the repo

**Positioning:** "A top-rated Shopify Plus agency from Poland" — "We provide a boutique level of service and a hands-on approach. We believe human touch must drive creativity and quality."
**Typography:** Large, medium-weight sans headline ("Bring new energy to digital commerce") overlaid directly on full-bleed product photography, with a dark wash for legibility.
**Layout/grid:** A numbered solutions list (`01 Design`, `02 ...`) — service name set huge on the left, description in smaller type on the right; clean two-column editorial rhythm, not an icon-card grid.
**Imagery:** Real client product photography (a deodorant brand, a shapewear brand) in a plain two-up grid — no stock photography, no device mockups.
**Motion:** Not conclusively tested — content appeared on scroll but animation vs. simple reveal-on-scroll wasn't confirmed.
**Navigation & IA:** `Solutions · Work · Insights · About · Shopify Plus · Contact` — "Shopify Plus" gets its own top-level nav slot alongside the creative categories, the same structural move Imagyn's D-015 resolution calls for with Imagyn Reviews.
**Case studies:** Grid links to client work; not opened this pass.
**Enquiry/CTA:** Persistent "Book a call" (top-right) and an inline "Book a consultation" with a named founder's headshot — personal, senior-led framing rather than a generic form link.
**Performance/accessibility (quick check):** Not tested; a full-width GDPR cookie-settings modal covered the lower hero on first load.

**Principle to take (in our own words):** Direct proof that a genuine Shopify Plus specialist can read as premium and editorial rather than "techy" — large confident type, real product photography, zero dashboards/gradients. Validates CLAUDE.md §3's instruction not to give commerce work a different visual language.
**What to avoid / cliché risk:** The cookie-settings modal sat directly over the hero's lower third on load — worth designing Imagyn's own consent UI so it doesn't fight the first-viewport composition ([06 heroGuidance](06-CREATIVE-DIRECTION.md)).
**Relevance to Imagyn (1–5):** 5 — direct, first-hand proof that Pillar B's positioning (premium design + genuine Shopify Plus expertise) is achievable and already done well by at least one real studio.

### REF-003 — StandardVision (Los Angeles)
- URL: https://standardvision.com
- Category: R1/adjacent — independent studio, typography-led, but working in experiential media/architecture rather than branding — kept as a structural analog, not a discipline match
- Date visited: 2026-11-07 · Visited by: Claude (this session)
- Devices checked: desktop only
- Screenshots: captured in-session, not stored in the repo

**Positioning:** "We create iconic destinations." — large-scale experiential media and architectural digital installations.
**Typography:** Bold sans, sentence case, two-line left-aligned headline over a full-bleed photograph; an outline-pill CTA ("Watch Reel").
**Layout/grid:** Full-bleed photography-led hero; a dark footer with a plain two-column sitemap plus a real studio address and phone number — a grounded, unmistakably real-world presence.
**Imagery:** Real architectural/installation photography of large-format LED media facades — not renders, not stock.
**Motion:** Not tested — no obvious scroll-triggered animation observed in the two captures taken, but this isn't a conclusive negative.
**Navigation & IA:** `Markets · Outdoor Media · Technology · Projects · News · Contact · About` — "Technology" sits as a co-equal top-level item next to creative/market categories, not a sub-page.
**Case studies:** Not opened this pass.
**Enquiry/CTA:** "Contact Us" pill plus a newsletter signup in the footer — modest, not aggressive.
**Performance/accessibility (quick check):** Not tested.

**Principle to take (in our own words):** Confirms "Technology" can be a co-equal nav item alongside creative categories without the site reading as a tech company — direct support for treating Imagyn's three pillars as structurally equal (D-015).
**What to avoid / cliché risk:** None observed worth flagging.
**Relevance to Imagyn (1–5):** 3 — useful for the nav-equality pattern specifically; StandardVision's own discipline (experiential architecture) is a looser match than REF-001 or REF-002.

### REF-004 — Bellroy (Australia)
- URL: https://bellroy.com
- Category: R3 — Shopify/commerce (inspo's "Soft Commerce" curated collection named this as the cover example)
- Date visited: 2026-11-07 · Visited by: Claude (this session)
- Devices checked: desktop only
- Screenshots: captured in-session, not stored in the repo

**Positioning:** "Considered Carry Goods: Wallets, Bags, Phone Cases & More" — a premium everyday-carry brand built around sustainability and craft.
**Typography:** On the live homepage, the hero used bold, heavy condensed sans in a promotional banner ("PROVEN. 16 YEARS AND COUNTING...") with an orange "SHOP THE BEST OF" CTA — louder and more sale-driven than the archived `inspo` capture suggested (a quieter beige/grey composition). **This is a genuine discrepancy between the archived screenshot and the live site at the moment of this visit** — homepage campaigns change over time, which is exactly why CLAUDE.md requires first-hand verification rather than trusting one screenshot.
**Layout/grid:** Below the hero banner, a clean three-up category grid ("Smoother Travel", "Organized Workdays", "Protected Tech") — bold condensed labels over real-use product photography, grouped by use-case rather than by product type.
**Imagery:** Real lifestyle photography of products in actual use (a muddy phone case, a hand holding a wallet mid-crosswalk) — not studio-only product shots.
**Motion:** Not tested.
**Navigation & IA:** Standard ecommerce category nav plus a persistent search bar — functional, not a differentiator.
**Case studies:** Not applicable — Bellroy is the commerce brand itself, not a studio presenting it as client work.
**Enquiry/CTA:** Standard "shop" CTAs; no agency-style enquiry flow (not applicable to this reference).
**Performance/accessibility (quick check):** Not tested; a cookie-consent bar sat at the very bottom, out of the way of the hero.

**Principle to take (in our own words):** Grouping commerce by real use-case ("organized workdays") rather than a flat product-category grid is a more editorial, benefit-led storytelling device Imagyn could carry into how Pillar B case studies are presented.
**What to avoid / cliché risk:** The loud discount/urgency banner copy reads as a conventional ecommerce sale push, not the "restrained soft commerce" the archived capture implied — a caution to verify any reference first-hand before citing it as a north star, even one a curated collection names as exemplary.
**Relevance to Imagyn (1–5):** 3 — the use-case-grouping pattern is worth borrowing; the live site as a whole is a partial reference, not a north star.

### REF-005 — Build in Amsterdam
- URL: https://buildinamsterdam.com
- Category: Owner-named reference (2026-11-07) — secondary basis for the confirmed creative direction, **Premium Expressive Minimalism** ([06 §1](06-CREATIVE-DIRECTION.md#1-confirmed-creative-direction-premium-expressive-minimalism-confirmed), D-021). Role: premium minimalism and digital commerce presentation (Pillar B)
- Date visited: 2026-11-07 · Visited by: Claude (this session)
- Devices checked: desktop only
- Screenshots: captured in-session, not stored in the repo

**Positioning:** "Certified Shopify Plus Partner" — "We build brands & digital flagship stores" — "shape the future of commerce by delivering cohesive & captivating omnichannel experiences that connect to convert." (Site currently shown under a "Front Row" parent brand lockup — worth noting if the owner wants this checked further, since agency ownership/branding can change.)
**Typography:** Huge, tight, bold sans display type (near-black on dark charcoal), set across 3–4 stacked lines, filling most of the right half of a split-screen hero.
**Layout/grid:** Split-screen hero — solid black panel left (logo only), headline and supporting copy right, both on dark ground. Restrained, confident, no imagery competing with the type in the first viewport.
**Imagery:** Not present in the hero itself (pure typographic opening); presumably appears in work further down the page (not scrolled past the cookie modal in this pass).
**Motion:** Not tested.
**Navigation & IA:** Minimal — no visible top nav in the hero itself, just logo and a persistent cookie-consent modal.
**Case studies:** Not opened this pass (`OUR WORK` CTA visible, not clicked).
**Enquiry/CTA:** Two outline-pill CTAs side by side — "OUR WORK" and "CONTACT US" — equal visual weight, simple.
**Performance/accessibility (quick check):** A full cookie-consent modal covered the centre of the viewport on load, similar to REF-002's Hyper Effekt — a second real example of consent UI competing with a considered hero; reinforces the principle already logged under REF-002.

**Principle to take (in our own words):** A commerce-focused studio can open with pure typography — no product photography at all in the first viewport — and still read as premium, by leaning entirely on scale, weight and restraint. Useful counter-example to the instinct that commerce work "needs" product imagery up front.
**What to avoid / cliché risk:** None observed beyond the cookie-modal issue already logged.
**Relevance to Imagyn (1–5):** 4 — owner-confirmed as part of the creative-direction basis; strong, verified example of premium minimalism applied to commerce positioning.

### REF-006 — Porto Rocha
- URL: https://portorocha.com
- Category: Owner-named reference (2026-11-07) — secondary basis for the confirmed creative direction, **Premium Expressive Minimalism** ([06 §1](06-CREATIVE-DIRECTION.md#1-confirmed-creative-direction-premium-expressive-minimalism-confirmed), D-021). Role: expressive editorial composition and portfolio storytelling
- Date visited: 2026-11-07 · Visited by: Claude (this session)
- Devices checked: desktop only
- Screenshots: captured in-session, not stored in the repo

**Positioning:** "PORTO ROCHA is a global strategy and design agency with offices in New York and London."
**Typography:** Small-caps wordmark; body copy set small and quiet; a live local clock/date widget ("Friday, November 6, New York, 15:41:42") sits beside the logo — an unusual, personal, editorial touch rather than a static headline.
**Layout/grid:** Three-column magazine layout: a fixed left rail (about blurb + client list with real logos — Tinder, Fursys, MoMA PS1), and two scrolling columns on the right functioning as a live journal/press feed, not a conventional "selected work" grid.
**Imagery:** Full-bleed project and press photography (a client's building, campaign stills, award photography) mixed directly with editorial text — work and writing interleaved rather than separated into different page templates.
**Motion:** Not tested.
**Navigation & IA:** No conventional top nav visible in the hero — navigation happens through the left rail's project list and a "Show all projects" toggle. Unconventional, but the fixed rail keeps orientation clear while the right side scrolls.
**Case studies:** Left-rail entries (Tinder, Fursys, MoMA PS1) link to project pages; not opened this pass.
**Enquiry/CTA:** None visible in the viewports captured — this is a highly editorial homepage, not a conversion-first one.
**Performance/accessibility (quick check):** Not tested.

**Principle to take (in our own words):** Treating the homepage as a living journal — real, dated news and press mentions mixed with work — reads as considerably more expressive and alive than a static portfolio grid, while staying typographically restrained (small type, quiet colour, no gradients). Directly demonstrates "expressive editorial composition" without sacrificing minimalism in the type/colour system itself — the core tension the confirmed direction asks Imagyn to resolve.
**What to avoid / cliché risk:** The near-total absence of a conventional nav or CTA works for an established, inbound-led studio; Imagyn's site still needs qualified-enquiry generation as a primary goal ([02 §1](02-WEBSITE-STRATEGY.md#1-role-of-the-website)), so this pattern should inform *tone*, not be copied as structure.
**Relevance to Imagyn (1–5):** 4 — owner-confirmed as part of the creative-direction basis; the clearest verified example of "expressive within minimal" in this research set.

### REF-007 — Oscar (Webflow agency template) — PRIMARY, LOCKED
- URL: https://oscar-agency-template.webflow.io
- Category: Owner-named reference (2026-11-07) — **primary, locked** design blueprint (D-022). Structural approach only — original Imagyn branding/content/assets, no copied source code or assets.
- Date visited: 2026-11-07 · Visited by: Claude (this session) · Devices checked: desktop only
- **Update 2026-11-08:** revisited at a genuine mobile viewport (406×763, confirmed via `window.innerWidth`, not an emulated resize) specifically to resolve the open menu-overlay question below. The menu overlay **is now verified first-hand**.

**Positioning:** "Building sharp digital ideas for today and beyond." — a generic Webflow agency template, not a real studio (no "About/positioning" facts to borrow, only structure).
**Typography:** A massive wordmark ("OSCAR") set far larger than the viewport, bleeding off the top edge and overlapping a full-bleed hero video — headline and tagline sit in the lower-left third over the same video. Body/manifesto section pairs a tiny eyebrow line with a large two-line statement headline ("Where creativity meets intention for real impact.") — headline-as-content is used repeatedly, not just in the hero. At mobile width the wordmark reflows to a large but viewport-contained lockup (not bled off-edge the way it is on desktop).
**Layout/grid:** Sections alternate: full-bleed video hero → two-column manifesto (small label left, large statement + body right) → work teaser row → "Our approach" (image + 3-value list) → journal/press grid (3-up cards with category pill + image + title + date) → closing CTA (text + photo) → dark footer.
**Imagery:** Full-bleed looping/scrubbing background video in the hero (people in motion, shot handheld/lifestyle style); real photographic imagery throughout, no illustration or 3D.
**Motion:** Confirmed: a scroll-scrubbed or auto-playing hero video (frame changed across repeated captures).
**Navigation & menu overlay — confirmed first-hand (2026-11-08):** at mobile width the header shows a simple "Menu" text label (top-right) next to a pill-style "Get in touch" button. Tapping "Menu" swaps the label to "Close" and opens a **full-screen, near-black takeover overlay** — not a slide-in drawer or dropdown. Inside it: five nav links (`Home · Services · Work · About · News`) stacked left-aligned in very large (~40px+) sans-serif type with generous line spacing, the current page underlined; a repeated "Get in touch" line sits near the bottom of the overlay above small utility links (Sitemap/Buy — Webflow marketplace chrome, not part of the design to reproduce). No icons, no imagery inside the overlay — type and whitespace only, consistent with the rest of the site's restraint.
**Navigation & IA (from footer, desktop pass):** `Navigate`: Home / Work / About / Services / Pricing. `Learn`: News / Testimonials / FAQs / Careers / Contact. (A third footer column, "Template," is Webflow-marketplace chrome — Style Guide/Licenses/Changelog/Instructions — not part of the design to reproduce.)
**Case studies:** Not opened this pass.
**Enquiry/CTA:** "Let's work together" appears twice (hero, closing CTA) as a simple underlined text link, not a button — restrained, not aggressive. The mobile menu's CTA is a solid pill button, a deliberate escalation from the text-link CTA used elsewhere.
**Performance/accessibility (quick check):** Not tested. On desktop the hamburger sits over a busy hero video with low icon-only discoverability — a real risk, confirmed only at mobile width where "Menu" is a clear text label instead.

**Principle to take (in our own words):** The oversized, bled-off wordmark over a full-bleed hero video, paired with a small headline/body statement lower in the frame, is the single strongest structural device here — it's the "ownable idea" pattern Imagyn's own §4 challenge is looking for, adaptable with Imagyn's own name/typeface rather than copied. The alternating rhythm (full-bleed media → two-column text → grid → CTA → footer) is a reusable page-sequencing template.
**What to avoid / cliché risk:** The hidden/hard-to-find navigation is a usability risk, not a virtue — Imagyn's site has a stated commercial goal (qualified enquiries) that a disoriented visitor works against. Reproduce the visual confidence, not the discoverability problem.
**Relevance to Imagyn (1–5):** 5 — explicitly locked by the owner as the primary structural blueprint.

### REF-008 — Muse (Framer template)
- URL: https://themuse.framer.website
- Category: Owner-named reference (2026-11-07) — confirmed URL, supersedes the unconfirmed entry previously logged in [§8](#8-owner-input-confirm). Role: minimal hero and typography, spacing and atmosphere; large project imagery; a touch more expressive than its own baseline.
- Date visited: 2026-11-07 · Visited by: Claude (this session) · Devices checked: desktop only

**Positioning:** "We shape brands and design timeless digital spaces." — "From concept to launch, we design brands and websites that speak louder than words."
**Typography:** Quiet, left-aligned nav in small caps (`ABOUT / PROJECTS / JOURNAL / CAREER / CONTACT`); a script/italic serif wordmark ("Muse") centred in the nav bar — the one expressive flourish in an otherwise plain-sans layout. Large but restrained sans headline, three lines, sentence case.
**Layout/grid:** Flat `#f4f4f4` background hero with headline left, a small "MUSE / EXPLORE SELECTED WORKS / VIEW WORK" module right — genuinely minimal, no imagery in the first viewport at all. Immediately below: one full-bleed project photo with a caption overlay, then a horizontal **numbered project scrubber** — `(01) Sarnic House (02) Atolye Analog (03) Ven Studio` — an unusual list-as-navigation device instead of a grid.
**Imagery:** Large, single full-bleed project photo per scroll beat rather than a multi-up grid — directly supports the "large project imagery" feedback.
**Motion:** Not tested beyond scroll reveal.
**Navigation & IA:** Simple five-item top nav; a horizontal numbered list substitutes for a visual work-index grid on the homepage itself.
**Case studies:** Not opened.
**Enquiry/CTA:** "COLLABORATE WITH MUSE" block with a plain "CONTACT" button — small, quiet, not pushy.
**Performance/accessibility (quick check):** Not tested.

**Principle to take (in our own words):** True hero minimalism means being willing to show *no* imagery at all in the first viewport — type and whitespace alone carry it, with the first large image arriving as a deliberate second beat. Confirms the owner's stated preference directly.
**What to avoid / cliché risk:** None observed.
**Relevance to Imagyn (1–5):** 5 — owner-named reference, now fully verified first-hand.

### REF-009 — Miles Everett (Webflow template)
- URL: https://miles-everett.webflow.io
- Category: Owner-named reference (2026-11-07) — "approximately 80% of its overall design language and layout is desired"
- Date visited: 2026-11-07 · Visited by: Claude (this session) · Devices checked: desktop only

**Positioning:** "Creative and collaborative Studio based in London specializing in crafting enduring experiences."
**Typography:** Huge, tight, bold sans wordmark ("Miles Everett") as the literal headline, with a small "Portfolio '25" eyebrow and "(Scroll to explore)" hint — confident, editorial, almost no colour.
**Layout/grid:** Nav is three plain text groups — `Portfolio '25` (left/eyebrow) · `Work, Studio, News` (centre) · `Get in touch` (right, underlined) — no logo mark, the typographic name itself is the nav's left anchor. Immediately below the name: one full-bleed portrait photo, then an "Our Story" section where the **body paragraph itself is set large**, like a second headline, with smaller supporting paragraphs to the right.
**Imagery:** Large-format, full-bleed portrait photography, not product/work shots in this section.
**Motion:** Not tested.
**Navigation & IA:** `Work, Studio, News` — three items only, deliberately short.
**Case studies:** Not opened.
**Enquiry/CTA:** "Get in touch" in nav; "Learn more about us" as a quiet text link.
**Performance/accessibility (quick check):** Not tested.

**Principle to take (in our own words):** Setting a full paragraph of body copy at near-headline scale ("We are creators, builders, and problem-solvers...") is a distinct device from Oscar's short-statement headlines — a second typographic register Imagyn could use for the Studio/About narrative specifically.
**What to avoid / cliché risk:** None observed.
**Relevance to Imagyn (1–5):** 4 — owner-confirmed as the dominant (80%) layout reference, strong structural match to an editorial agency homepage.

### REF-010 — Morillas (Barcelona)
- URL: https://morillas.com
- Category: Owner-named reference (2026-11-07) — role: header and navigation inspiration
- Date visited: 2026-11-07 · Visited by: Claude (this session) · Devices checked: desktop only

**Positioning:** A real, established Barcelona branding agency (FC Barcelona's 125th-anniversary identity shown as the lead case study) — not a template.
**Typography:** Plain sans logotype and nav labels; the hero's typographic interest comes from the *case study itself* (a club-crest graphic), not large display type.
**Layout/grid:** Conventional, confident top nav: `Morillas` logo left, `Work / Barcelona 1962 / About / Blog / Contact` centre-right, language switcher (`Es/En`) far right — clean, five items, no mega-menu. Hero is a single large case-study visual with a caption bar underneath (client name, one-line description, pagination dots, a literal "Scroll down" label with a progress bar) rather than a headline-led hero.
**Imagery:** Full-bleed, high-production case-study photography/graphics.
**Motion:** A horizontal progress bar next to "Scroll down" fills as the visitor scrolls — a concrete, simple example of purposeful scroll feedback.
**Navigation & IA:** Five-item nav, language switcher as a persistent utility — directly useful for Imagyn's international positioning.
**Case studies:** "Our Featured Works" grid below the hero, alternating large tiles.
**Enquiry/CTA:** "Contact" in nav only in this pass.
**Performance/accessibility (quick check):** A cookie-consent modal appeared, same pattern already logged under REF-002/REF-005.

**Principle to take (in our own words):** A plain, five-item, equal-weight top nav with a persistent language/locale switcher is the right level of restraint for a studio serving international clients — directly relevant to Imagyn's stated US/English-market focus.
**What to avoid / cliché risk:** None observed beyond the now-repeated cookie-modal pattern.
**Relevance to Imagyn (1–5):** 4 — owner-confirmed, specifically for header/nav structure.

### REF-011 — Thirstcraft (London / Glasgow / New York)
- URL: https://thirstcraft.com
- Category: Owner-named reference (2026-11-07) — role: portfolio section inspiration
- Date visited: 2026-11-07 · Visited by: Claude (this session) · Devices checked: desktop only

**Positioning:** "A global design and innovation studio shaping the future of beverage... Trusted creative partner to the world's biggest and most ambitious drinks brands."
**Typography:** A cursive script logo/hero wordmark ("Thirst") rendered as a large 3D graphic filled with real product photography (bottles and cans) — a bold, maximalist signature, considerably louder than Oscar, Muse or Miles Everett.
**Layout/grid:** Portfolio presented as a **two-column alternating grid of large tiles** — each tile is a full-bleed image with the client/product's own branding visible in-shot (Heineken Studio, SKYY Vodka, Bruichladdich, Breuckelen), a bold title, a one-line description, and small category tags (`Innovation / Strategy / VBI`).
**Imagery:** Large, loud, full-bleed — the opposite end of the expressiveness spectrum from Muse, which is exactly why the owner named it specifically for portfolio inspiration rather than overall tone.
**Motion:** Not tested.
**Navigation & IA:** Logo top-left, single "Menu" control top-right — minimal, icon/label-driven like Oscar.
**Case studies:** The tiles themselves link out; not opened further.
**Enquiry/CTA:** Not reached in this pass.
**Performance/accessibility (quick check):** Not tested.

**Principle to take (in our own words):** A two-column alternating portfolio grid with large imagery, a bold title, one descriptive line and short category tags is a clean, reusable pattern for Imagyn's `/work` index — the "portfolio projects may be colourful and experimental" principle in [06 §5.4](06-CREATIVE-DIRECTION.md#54-imagery) is exactly what this reference demonstrates in practice.
**What to avoid / cliché risk:** Thirstcraft's own hero (3D lettering, maximalist) is explicitly **not** the tone the owner asked for site-wide — use this reference for the portfolio grid structure only, not the hero treatment.
**Relevance to Imagyn (1–5):** 4 — owner-confirmed, specifically for portfolio-grid structure, not overall tone.

### REF-012 — Eleveight Studio
- URL: https://www.eleveight.studio
- Category: Owner-named reference (2026-11-07) — role: showcasing services, features, benefits, capabilities, sectors and process
- Date visited: 2026-11-07 · Visited by: Claude (this session) · Devices checked: desktop only

**Positioning:** "Shaping websites for immersive digital brands. We design, build & ship websites that shape the future of your business."
**Typography:** Large, plain sans headline on a flat light-grey ground; two pill CTAs ("Let's talk" filled white, "Pricing" filled black) side by side.
**Layout/grid:** A reusable **icon + title + one-line description** card pattern used twice for different content: a 4-up "Benefits" row (Fast turnaround / Tailored design / Scalable solutions / Fixed price) and a 5-up "Approach" process grid (Consulting / Collaborative review / Make it pop / Iterate / Ready to take off). A sector list (`AI, SaaS, eCommerce, Fintech, Automotive, Real Estate`) sits in a single rounded, high-contrast lime-green card — a clean way to list many short items without a card-per-item grid.
**Imagery:** Sparse — this is a capability/process-led page, not an imagery-led one; a large stat row ("00+ / 00% / 00+") is present but was still mid-animation (counting up) in both captures taken, so exact figures weren't confirmed.
**Motion:** Confirmed, directly observed: headings use a **text-scramble/decode-in animation** — a heading rendered briefly as scrambled characters (`$ebsi*e*Mi-?ati!n`) before resolving to real words (`Website Migration`) as it entered the viewport. A legible, purposeful reveal effect, distinct from a plain fade-up.
**Navigation & IA:** Not fully captured this pass (scrolled past the header).
**Case studies:** Two client-style tiles shown (Bezi, Ideogram) styled as embedded browser-window screenshots rather than photography — a device worth noting for Pillar C (AI & Digital Products) case studies specifically.
**Enquiry/CTA:** "Let's talk" / "Pricing" dual CTA in the hero.
**Performance/accessibility (quick check):** Not tested; the text-scramble animation should be checked against `prefers-reduced-motion` if adapted.

**Principle to take (in our own words):** The icon+title+description card is reused consistently for two different content types (benefits, process) rather than inventing a new layout per section — directly useful for how Imagyn's three pillar pages present service groups ([04](04-SERVICES-AND-CAPABILITIES.md)) without becoming "repetitive card grids" (CLAUDE.md §2), since the *content* varies even when the *module* repeats. The text-scramble heading reveal is a concrete, purposeful motion idea for [06 §5.5](06-CREATIVE-DIRECTION.md#55-motion).
**What to avoid / cliché risk:** The browser-window-screenshot case-study treatment only works once Imagyn has real, confirmed product screens to show (Imagyn Reviews) — not to be used as a placeholder device for unconfirmed work (CLAUDE.md §6).
**Relevance to Imagyn (1–5):** 4 — owner-confirmed, specifically for services/capabilities/process presentation.

### Candidates identified via `inspo` only — not yet live-visited

These surfaced in this session's `inspo` searches and look relevant, but per [07 §4](07-DESIGN-REFERENCES.md#4-tools-and-method) and [CLAUDE.md §6](../CLAUDE.md), nothing here is promoted to a full `REF` entry — or cited as a settled principle — until actually visited and screenshotted first-hand. Listed as a starting point for the next research pass.

| Candidate | Category | Why it surfaced |
|---|---|---|
| basement.studio | R2 | "A digital studio & branding powerhouse... the convergence of creativity, design, and technology" |
| fiddle.digital | R2/R7 | "Design-Led Engineering Digital Agency"; badges shown for a Webby win and two "Studio of the Year" nominations — needs WebSearch/live verification before citing as fact |
| Vasa.works | R2 | "Crafting websites for tech companies" — real client logos (Klarna, Attio) |
| NB Studio (nbstudio.co.uk) | R1 | UK branding agency, award-winning per own copy |
| Buck (buck.co) | R1 | Large global creative company; strong type system, useful for structure even though scale differs from Imagyn |
| Drexler (drxlr.com) | R1 | Extreme single-word typographic scale as a signature device |
| Herzog & de Meuron (herzogdemeuron.com) | R1/R5 | Architecture practice; editorial portfolio-grid technique, outside the agency bubble |
| Commercial Type (commercialtype.com) | R6 | Type foundry; full-bleed colour-blocked type specimens |
| Displaay (displaay.net) | R6 | Independent type foundry; Swiss restraint, single accent colour |
| Anthropic (anthropic.com) | R8 (anti-cliché AI reference) | Restrained, editorial AI company site — serif/sans pairing, selective word-underlining, warm off-white ground; proof that "AI" doesn't require gradients or glowing orbs |
| Leonardo.ai, Weaviate, Ploy, Buzz | R8 (avoid) | Generic AI-agency clichés in active use today: 3D neon tunnel type, graffiti mascots, blurred stock-photo balloons, acid-bright bubble type — concrete, current examples of what CLAUDE.md §2 already tells us to avoid |
| Captions.ai, General Intelligence Company | R8 (avoid, softer case) | Pastel glassmorphism gradients and dreamy illustration — more tasteful than the above, but still the gradient/glass language CLAUDE.md §2 rules out |

## 7. Synthesis (first pass, 2026-11-07 — Phase 3 still in progress, not final)

`[PROPOSED]` Based on four first-hand references ([REF-001](#ref-001--14islands-stockholm) to [REF-004](#ref-004--bellroy-australia)) plus the `inspo` candidate pool (§6). This is a first pass, not the Phase 3 close — R4, R6, R7 and R8 still need live visits before Gate G3.

**Patterns that read as table stakes for a premium studio:**
- Large, confident sans-serif display type as the primary hero device (seen in all four references) — type-as-hero is the baseline, not a differentiator on its own.
- Full-bleed, real (not stock) photography — every reference used real work/product/installation imagery.
- A grounded, specific studio presence (real address, named founder, specific client names) rather than vague "we're a creative studio" copy.

**Patterns that are overused or risk reading generic:**
- The "massive two-word stacked headline" device (14islands' "Design & Technology") is distinctive today but is a known pattern across design-tech studios — if Imagyn uses a similar lockup, it needs a genuinely different typographic or compositional twist, not the same ampersand move.
- Cookie-consent modals sitting over the hero's lower third (seen on Hyper Effekt) undermine an otherwise considered first viewport — worth deciding Imagyn's consent UI early, not as an afterthought.

**Gaps — what the research set doesn't do, that Imagyn could own:**
- None of the references found so far genuinely combine all three of Imagyn's pillars (branding, commerce, product) under one roof with equal visibility. 14islands is design+tech but doesn't do branding/identity work as a named pillar; Hyper Effekt is commerce-only; StandardVision is experiential-only. **A studio site that gives branding, Shopify commerce and an owned AI product equal, connected billing is not something this pass found an example of** — which is either a genuine opportunity for Imagyn to be distinctive, or a signal that the three-pillar structure is unusual enough to need extra care in execution (see [03 §3](03-BRAND-POSITIONING.md#3-the-tension-to-manage--resolved)).
- "Technology" or "AI" as a co-equal top-level nav item (not a sub-page) appeared in two references (14islands, StandardVision) — supports D-015's instruction that Imagyn Reviews gets real nav-level prominence rather than being buried.

**Principles feeding into [06 Creative Direction](06-CREATIVE-DIRECTION.md):**
1. One distinctive, recurring device (a shape, a crop, a typographic tic) can carry "ownability" more effectively than many small decorative choices (REF-001).
2. "Technology"/product pillars can sit as structurally equal nav items without the site reading as a tech company (REF-001, REF-003) — directly supports D-015.
3. Commerce work can be presented with full editorial confidence — large type, real photography, no dashboards — without a "techy" shift in visual language (REF-002).
4. Grouping commerce storytelling by use-case/benefit rather than flat product category is a more editorial pattern worth testing for Pillar B case studies (REF-004).
5. A grounded, specific studio presence (real address, named person behind the "book a call" CTA) reads more premium and trustworthy than an anonymous contact form (REF-002) — relevant to [05 §7 enquiry form](05-SITEMAP-AND-CONTENT-ARCHITECTURE.md#7-enquiry-form).
6. Plan consent/cookie UI as part of the hero composition, not an afterthought that covers it (REF-002).
7. Verify any reference first-hand before treating it as a north star — even a curated, well-regarded source can be stale or campaign-dependent (REF-004's discrepancy with its own archived capture).

**Open for the next research pass:** R4 (studios presenting an owned product alongside client work — no strong example found yet), R6 (type foundries — candidates identified, not live-visited), R7 (award-recognised sites — blocked this pass by the `awwwards` MCP being disconnected), R8 (anti-references — candidates identified via `inspo`, not live-visited, so not yet formal `REF` entries).

## 8. Owner input `[CONFIRM]`

Owner-supplied references are welcome, both sites the owner admires and sites they dislike. Add them to the log with the source noted ("owner-suggested"). Each one gets the same critical evaluation.

**Muse — owner-supplied, 2026-11-07.** `[RESOLVED]` URL confirmed by the owner as https://themuse.framer.website and visited first-hand — see [REF-008](#ref-008--muse-framer-template) above for the full entry.
