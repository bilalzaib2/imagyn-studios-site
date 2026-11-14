# 05 — Sitemap & Content Architecture

Last updated: 2026-10-30 · Related: [02 Website Strategy](02-WEBSITE-STRATEGY.md) · [04 Services](04-SERVICES-AND-CAPABILITIES.md) · [09 CMS](09-CMS-AND-PORTFOLIO-STRUCTURE.md)

> Everything in this document is `[PROPOSED]` unless tagged otherwise. It gets finalised in **Phase 5** (sitemap, content strategy, wireframes) after creative direction is approved. See [10](10-PROJECT-ROADMAP.md).

---

## 1. Sitemap `[PROPOSED]`

```text
/                                   Home
/work                               Work index (filter by pillar)
/work/[slug]                        Case study
/services                           Services overview (three pillars)
/services/branding-design           Pillar A — Branding & Design
/services/shopify-commerce          Pillar B — Shopify & Digital Commerce
/services/ai-digital-products       Pillar C — AI & Digital Products
/products                           Products overview          [PENDING: needed if only one product?]
/products/imagyn-reviews            Imagyn Reviews product page (links out)
/studio                             About the studio, approach, people [CONFIRM: people]
/contact                            Start a project (enquiry form) + general contact
/journal                            Journal / insights          [PENDING: launch or later]
/journal/[slug]                     Article                     [PENDING]
/privacy                            Privacy policy
/terms                              Terms                        [PENDING: needed?]
/404                                Not found (designed)
/studio-cms                         Sanity Studio (private, noindex) [PENDING: path/placement — see 08]
```

`[CONFIRMED]` Exactly three services pillars (`/services/branding-design`, `/services/shopify-commerce`, `/services/ai-digital-products`). Imagyn Reviews is a **product**, not a fourth pillar — see §3 below for its required homepage prominence (D-015).

`[CONFIRMED]` (D-021, 2026-11-07) The three capabilities must be immediately discoverable from navigation, and `/work` must be prominent with categories matching the three pillars (Branding & Design, Shopify & Digital Commerce, AI & Digital Products — see [01 §1](01-BUSINESS-STRATEGY.md#1-what-imagyn-is) for the confirmed pillar names). Note: the owner's 2026-11-07 message used slightly different pillar phrasing ("Brand Identity & Design", "Shopify & E-commerce") — this document keeps the officially `[CONFIRMED]` D-002 names until the owner confirms whether that's a deliberate rename.

URL slugs are `[PENDING]` until the pillar names are final. Keep them short, readable and stable, because changing them later costs SEO equity.

> **Challenge:** `/products` as an index for a single product is thin. Options: (a) link straight to `/products/imagyn-reviews` from the nav and skip the index until there's a second product; (b) keep the index, framed as "Products by Imagyn" to signal intent to build more. Recommendation: **(a)**, with a redirect from `/products` to the Imagyn Reviews page until a second product exists.

## 2. Navigation `[PROPOSED]`

**Primary nav (desktop):** `Work` · `Services` · `Imagyn Reviews` · `Studio` · `Start a project` (styled as the call to action)

- `Services` opens a simple panel with the three pillars, not a mega-menu.
- Naming `Imagyn Reviews` directly in the nav gives the product the major visibility required by D-015, without a thin products index. If a second product appears, rename it to `Products`.
- Logo returns home. The current section is indicated subtly.

**Mobile nav:** full-screen overlay with large typographic links (an editorial moment, not a hamburger drawer), keyboard and screen-reader accessible, focus trapped while open.

**Footer:** studio statement, the three pillars, Imagyn Reviews (external link noted), contact email `[CONFIRM]`, social links `[CONFIRM: which channels]`, location line `[CONFIRM]`, legal links, copyright.

## 3. Homepage sections `[PROPOSED]`

The order follows the message hierarchy in [02 §4](02-WEBSITE-STRATEGY.md#4-messaging-direction).

| # | Section | Purpose | Content source | Notes |
|---|---|---|---|---|
| 1 | **Opening statement** | Point of view, typographically led | Headline `[PENDING]` + short intro | Not a stock hero with video and two buttons. Type is the hero |
| 2 | **Selected work** | Immediate proof | 3–6 featured case studies (CMS) | Editorial composition with varied scale, **not** a uniform card grid. `[CONFIRMED]` (D-021) large, immersive project imagery — the portfolio is where the site's expressive energy lives, inside the site's otherwise minimal frame ([06 §5.4](06-CREATIVE-DIRECTION.md#54-imagery)) |
| 3 | **Three pillars** | What we do, as one practice | Pillar summaries (CMS) | Each links to its pillar page; equal weight |
| 4 | **Imagyn Reviews feature** | Flagship product visibility | Product summary + visuals `[CONFIRM]` | Distinct but on-brand; links to product page |
| 5 | **Approach** | How we work, building trust without fake proof | 3–5 principles or steps (CMS) | Short. Avoid the generic "Discover / Design / Develop / Deliver" |
| 6 | **Studio** | Who's behind it | Short studio statement, link to /studio | People/photos only if confirmed |
| 7 | **Start a project** | Conversion | CTA + short form or link to /contact | Pillar selector |
| — | Footer | | | |

`[CONFIRMED]` Sections 3 and 4 are deliberately separate: the three pillars (section 3) and the Imagyn Reviews feature (section 4) each get full, prominent homepage treatment. Imagyn Reviews is not merged quietly into Pillar C's card (D-015).

**Not included at launch unless real content exists `[CONFIRMED rule]`:** client logo wall, testimonials, statistics band, awards strip.

## 4. Page templates `[PROPOSED]`

| Template | Key modules |
|---|---|
| **Work index** | Intro line; filter by pillar (and later by sector); list/visual toggle `[PENDING]`; projects ordered manually in the CMS. `[CONFIRMED]` (D-021) filter categories are the three pillars (Branding & Design, Shopify & Digital Commerce, AI & Digital Products); imagery shown large, not thumbnail-scale |
| **Pillar page** | Point of view → service groups ([04](04-SERVICES-AND-CAPABILITIES.md)) → selected work for that pillar → engagement/process → FAQ (real questions only) → CTA with pillar pre-selected |
| **Imagyn Reviews page** | What it is → who it's for → product visuals → why Imagyn built it (studio story) → link out to the product site. Metrics only if verified |
| **Studio** | Studio story `[CONFIRM]` → principles → people `[CONFIRM]` → ways of working → location/time zone `[CONFIRM]` |
| **Contact / Start a project** | Enquiry form (§7) · direct email · response expectation `[CONFIRM]` |
| **Journal** | `[PENDING]` |

## 5. Case-study architecture `[PROPOSED]`

Each case study is built from a **fixed header and footer** plus **flexible content modules**, so every project gets art direction suited to it without a one-off layout.

**Fixed header**
- Project title and one-line summary
- Hero media (image or video)
- Meta: client `[CONFIRM: permission to name]`, year, sector, pillar(s), services, team/credits, live link (optional)

**Narrative (recommended order, all optional except Overview)**
1. Overview: the brief in two or three sentences
2. Challenge: the real problem
3. Approach: thinking, strategy, key decisions
4. Solution: the work, shown through flexible modules
5. Outcome: **only verified results**; otherwise leave the section out

**Flexible content modules** (CMS blocks; full list in [09 §3](09-CMS-AND-PORTFOLIO-STRUCTURE.md#3-proposed-content-model-pending))
Full-bleed image · image pair · image grid (varied ratios) · video · rich text · pull quote (client quotes only if real and approved) · type specimen · colour palette · before/after · device mockup (real screens only) · credits.

**Fixed footer**
- Next project (by pillar or manual) · CTA

**Content standards**
- At least one case study per pillar at launch is the target. If a pillar has none, its page leans on capabilities and Imagyn Reviews and does not invent work. `[PROPOSED]`
- Each case study must have usable, high-resolution, approved imagery. Low-quality assets weaken the premium position more than a missing project does.
- Client confidentiality: support anonymised case studies ("Confidential client, skincare brand") where permission to name is not given.

## 6. Imagyn Reviews: separation in practice `[CONFIRMED principle]` / `[PROPOSED execution]`

- The agency site **describes** and **links to** Imagyn Reviews. It does not embed its app, share its login, pull its data, or reproduce its pricing/docs.
- Outbound links open the product's own domain `[CONFIRM]`, marked as external.
- Product screenshots are static, optimised assets stored in this site's CMS, not fetched from product infrastructure.
- The two sites have separate analytics `[PROPOSED]`. Cross-domain tracking only with explicit approval.

## 7. Enquiry form `[PROPOSED]`

Fields: name · email · company · website (optional) · pillar(s) of interest (multi-select) · project description · budget band `[CONFIRM: bands]` · timeline · how they heard about Imagyn (optional).

Behaviour: pre-select the pillar from the referring page; spam protection without an intrusive CAPTCHA (honeypot plus rate-limiting first); a confirmation state that sets expectations. Delivery service `[PENDING]`. It may carry a cost, so it needs approval ([08 §6](08-TECHNICAL-ARCHITECTURE.md#6-third-party-services-and-cost-approval)).

## 8. Content inventory needed from the owner

See [09 §5](09-CMS-AND-PORTFOLIO-STRUCTURE.md#5-portfolio-intake) for portfolio intake. Other content: studio story, founder/people info, contact details, social links, legal entity name for privacy/terms `[CONFIRM]`, Imagyn Reviews details ([04 §4.1](04-SERVICES-AND-CAPABILITIES.md#41-imagyn-reviews-flagship-owned-product)).

## 9. Existing site and SEO migration `[CONFIRM]`

- Is there a live site on imagyn.co today? Where is it hosted, and on what platform?
- Are there URLs with search traffic or backlinks that need 301 redirects?
- Collect a URL inventory before launch (Phase 9), so redirects are planned and not guessed.
