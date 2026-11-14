# 02 — Website Strategy

Last updated: 2026-10-30 · Related: [01 Business Strategy](01-BUSINESS-STRATEGY.md) · [03 Brand Positioning](03-BRAND-POSITIONING.md) · [05 Sitemap](05-SITEMAP-AND-CONTENT-ARCHITECTURE.md)

---

## 1. Role of the website

`[CONFIRMED]` The site is the studio's main sales and positioning tool. It must:
1. Position Imagyn internationally as a premium, design-first studio.
2. Generate qualified client enquiries.
3. Show three pillars with meaningful visibility, including Imagyn Reviews as the flagship product.
4. Be a distinctive piece of design in itself, not "another agency template".

`[PROPOSED]` The site **is itself a portfolio piece**. For a design-first studio, the site is the first case study every prospect sees. Its quality is part of the argument, so craft decisions (type, layout, motion, performance) are commercial decisions, not decoration.

## 2. Website goals and success criteria

| Goal | What success looks like | Status |
|---|---|---|
| Qualified enquiries | Enquiry form collects scope, pillar, budget band and timeline; enquiries arrive pre-qualified | `[PROPOSED]` |
| Premium perception | Prospects describe the studio as considered and high-end; the site holds up next to internationally recognised studios | `[CONFIRMED]` goal / `[PROPOSED]` measure |
| Pillar clarity | A first-time visitor can name all three pillars after 30 seconds on the homepage | `[PROPOSED]` test |
| Proof | Every pillar has real, verified work or product evidence behind it | `[CONFIRMED]` rule |
| Performance and accessibility | Core Web Vitals "good" on mobile; WCAG 2.2 AA | `[PROPOSED]` ([08](08-TECHNICAL-ARCHITECTURE.md)) |
| Maintainability | The owner can add case studies, services and homepage content in Sanity without a developer | `[CONFIRMED]` (CMS in stack) |

## 3. Key visitor journeys `[PROPOSED]`

**J1 — Brand prospect** (identity/branding)
Homepage → selected work (branding project) → case study → Branding & Design service page → enquiry (pillar pre-selected).

**J2 — Commerce prospect** (Shopify)
Homepage or search → Shopify & Digital Commerce page → Shopify case study → enquiry.
*Needs:* signals of technical credibility (custom themes, performance, functionality) and commercial understanding.

**J3 — Product / AI prospect**
Homepage → AI & Digital Products page → Imagyn Reviews product page → (optional) link out to the Imagyn Reviews site, or enquiry.

**J4 — Referral / returning visitor** (already knows the studio)
Lands on homepage → Work index → enquiry. Must be quick: work and contact always one click away.

**J5 — Potential collaborator / hire** `[PENDING]`: decide whether careers or collaborators get any space at launch.

## 4. Messaging direction

`[CONFIRMED]` Final tagline and homepage headline are **undecided**. See [03 §5](03-BRAND-POSITIONING.md#5-tagline-and-headline--pending).

`[PROPOSED]` Messaging principles:
1. **Lead with conviction, not service lists.** The homepage opens with a point of view on design. The services come after.
2. **Specific beats superlative.** "Custom Shopify sections built for your merchandising team" beats "world-class e-commerce solutions".
3. **Show, then tell.** Work and product appear before claims about quality.
4. **Talk about AI plainly.** Describe what the product or system does, never "harness the power of AI".
5. **One voice across pillars.** Shopify and AI copy should sound as considered as branding copy.
6. **No borrowed credibility.** No client logos, numbers or quotes unless they are real and approved.

`[PROPOSED]` Message hierarchy for the homepage:
1. Who we are: a design-first studio (point of view).
2. Proof: selected work.
3. What we do: three pillars, presented as one connected practice.
4. What we've built: Imagyn Reviews.
5. How we work: brief, honest process.
6. Next step: start a project.

## 5. Strategic decisions

| # | Decision | Status | Rationale |
|---|---|---|---|
| WS-1 | Agency site and Imagyn Reviews site are fully separate (codebase, hosting, CMS, domain) | `[CONFIRMED]` | Protects both brands and limits risk; see [CLAUDE.md §7](../CLAUDE.md) |
| WS-2 | Imagyn Reviews appears as a dedicated product page plus a prominent homepage feature, linking out | `[CONFIRMED]` (D-015) | Gives the major visibility required by D-015 without duplicating the product's marketing site |
| WS-3 | Exactly three pillars, each with a dedicated page; the homepage presents them as one connected practice | `[CONFIRMED]` (D-015) | Equal visibility, while reinforcing that it's one studio, not three businesses; Imagyn Reviews is not a fourth pillar |
| WS-4 | Work is the primary navigation item and is filterable by pillar | `[PROPOSED]` | Work is the strongest proof; filters serve audience-specific journeys |
| WS-5 | Sections that need social proof (logos, testimonials, stats) are excluded until real content exists | `[CONFIRMED]` | Truthfulness rule |
| WS-6 | Launch with fewer, deeper case studies rather than many thin ones | `[PROPOSED]` | Depth signals premium quality; thin grids signal template |
| WS-7 | A structured enquiry form replaces a bare email link | `[PROPOSED]` | Qualifies leads; captures pillar, budget and timeline |
| WS-8 | Single language (English) at launch | `[PROPOSED]` | International positioning; localisation `[PENDING]` |
| WS-9 | Journal/insights section | `[PENDING]` | Only worth it if the owner will publish regularly; an empty journal hurts credibility |

## 6. What the website is not

- Not the Imagyn Reviews marketing site, help centre, pricing page or app login.
- Not a Shopify theme store or a list of every past job.
- Not a template with Imagyn's name on it.

## 7. Open questions

See [DECISION-LOG.md](DECISION-LOG.md) for the consolidated list. Website-specific items: priority markets (geo), enquiry qualification fields, journal yes/no, careers yes/no, language(s).
