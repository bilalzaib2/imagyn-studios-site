# 09 — CMS & Portfolio Structure

Last updated: 2026-10-30 · Related: [05 Sitemap](05-SITEMAP-AND-CONTENT-ARCHITECTURE.md) · [04 Services](04-SERVICES-AND-CAPABILITIES.md) · [08 Technical Architecture](08-TECHNICAL-ARCHITECTURE.md)

> `[PENDING]` **The final Sanity schema is not decided.** This is a draft content model to guide Phase 5 (content strategy) and Phase 8 (CMS integration). It will change once the sitemap, case-study modules and creative direction are approved.

---

## 1. Goals for the CMS `[PROPOSED]`

1. The owner can add, edit, reorder and feature case studies **without a developer**.
2. Editors control content and art-direction choices that matter (image crops, layout variants, featured order), but cannot break the design system (no free-form colours, fonts or spacing).
3. Every public page has editable SEO metadata.
4. The truthfulness rules are built into the content model (e.g. a case study can't be published without confirmed client-name permission).

## 2. What is managed in Sanity `[CONFIRMED scope]`

Portfolio projects · galleries · categories · case studies · services · products · homepage content · SEO metadata.

Plus `[PROPOSED]`: site settings (navigation, footer, contact details, social links), studio page content, legal pages, redirects.

## 3. Proposed content model `[PENDING]`

### 3.1 Documents

| Document type | Key fields | Notes |
|---|---|---|
| `siteSettings` (singleton) | studio name, contact email, social links, footer statement, default SEO, location line `[CONFIRM]` | |
| `homePage` (singleton) | headline `[PENDING copy]`, intro, featured projects (ordered references), pillar summaries (references), Imagyn Reviews feature (reference + override copy), approach items, CTA | Sections that need proof are not modelled until real content exists |
| `pillar` | title, slug, short summary, point of view (rich text), service groups (references), featured projects, process/engagement, FAQ, SEO | Three documents: Branding & Design / Shopify & Digital Commerce / AI & Digital Products |
| `service` | title, pillar (reference), description, `status` (offered / hidden), order | Only `offered` services render. Mirrors [04](04-SERVICES-AND-CAPABILITIES.md) |
| `project` (case study) | see §3.2 | Core of the site |
| `category` | title, slug, type (sector / discipline) | Pillars are separate; categories are a secondary filter |
| `client` | name, `canBeNamed` (boolean), anonymised descriptor, website, logo (only if permitted) | Supports confidential case studies |
| `product` | name, slug, summary, description, platform `[CONFIRM]`, stage, external URL, media, `verifiedFacts` (list), SEO | One document: Imagyn Reviews |
| `studioPage` (singleton) | story `[CONFIRM]`, principles, people (optional), ways of working | |
| `person` | name, role, portrait, bio | Only if the owner confirms showing people |
| `article` | title, slug, excerpt, body, cover, date, SEO | Only if the journal is approved ([02 WS-9](02-WEBSITE-STRATEGY.md#5-strategic-decisions)) |
| `legalPage` | title, slug, body, last updated | Privacy, terms |
| `redirect` | from, to, permanent | For migration ([05 §9](05-SITEMAP-AND-CONTENT-ARCHITECTURE.md#9-existing-site-and-seo-migration-confirm)) |

### 3.2 `project` (case study)

| Field | Type | Rule |
|---|---|---|
| title, slug | string, slug | required |
| summary | text (≤ 160 chars) | required; used in listings and SEO fallback |
| client | reference → `client` | required; name shown only if `canBeNamed` |
| year | number | required |
| pillars | references → `pillar` (1–3) | required; drives filters and cross-pillar proof |
| categories | references → `category` | optional |
| services | references → `service` | optional |
| heroMedia | image (with hotspot) **or** video | required |
| listingImage | image (with hotspot) | optional override for work index |
| overview, challenge, approach | rich text | overview required |
| body | array of **content modules** (§3.3) | the art-directed solution section |
| outcome | rich text + `outcomeVerified` (boolean) | renders **only if** `outcomeVerified = true` |
| credits | array (role, name, link) | optional |
| liveUrl | url | optional |
| featured, featuredOrder | boolean, number | homepage selection |
| `publishApproved` | boolean | **must be true to publish**: confirms owner approval of content, imagery and client permission |
| seo | `seo` object | |

### 3.3 Content modules (case-study blocks) `[PROPOSED]`

`fullBleedImage` · `imagePair` · `imageGrid` (with layout variant presets, not free layout) · `video` · `richText` · `pullQuote` (source, plus `isClientQuote` with an approval flag) · `typeSpecimen` · `colourPalette` · `beforeAfter` · `screenSequence` (real product/store screens) · `spacer/section break` (preset sizes only) · `credits`.

Each module offers a small set of **design-approved variants** (e.g. width: text / wide / full; background: default / inverse). This gives editors art-direction control while keeping the system intact.

### 3.4 Shared objects

- `seo`: meta title, description, OG image, `noindex`, canonical override.
- `imageWithAlt`: image + **required** alt text (or explicit "decorative" flag) + caption + credit.
- `cta`: label, target (internal reference / external URL), pillar pre-selection.

## 4. Editorial workflow `[PROPOSED]`

1. Draft in Sanity → preview in Draft Mode on the real design.
2. Owner approval → tick `publishApproved` → publish.
3. Publish triggers a webhook → on-demand revalidation → live in seconds.
4. Editor roles: owner (admin). Additional editors `[PENDING]`; the number of users affects the Sanity plan ([08 §6](08-TECHNICAL-ARCHITECTURE.md#6-third-party-services-and-cost-approval)).

## 5. Portfolio intake

`[CONFIRMED]` Portfolio projects and images will be **supplied by the owner**. Nothing is published that the owner hasn't supplied and approved.

### 5.1 What to supply per project

| Item | Required | Notes |
|---|---|---|
| Project name and client name | ✓ | plus permission to name the client (yes / anonymise) |
| Year, sector, pillar(s), services delivered | ✓ | |
| The brief and your role | ✓ | a few sentences is enough; copy gets written later |
| Final imagery | ✓ | highest resolution available, originals not screenshots of PDFs |
| Process material | optional | sketches, explorations, typography studies |
| Live URL | optional | Is it still live and still representative? |
| Verified outcomes | optional | only numbers you can stand behind and are allowed to share |
| Client quote | optional | only real, attributed, and with permission |
| Credits/collaborators | optional | |

### 5.2 Candidate projects to review in Phase 2 `[CONFIRM]`

These names come from earlier conversations with the owner. They are **not confirmed portfolio entries**. Each needs the owner's decision (include / exclude / anonymise) and supplied assets before it goes any further. Remove any line that shouldn't be considered.

| Candidate | Context from earlier conversations | Possible pillar | Decision |
|---|---|---|---|
| PGE Smart Tech | Brand-identity case study on the owner's Webflow portfolio | A | `[CONFIRM]` |
| Earthline | Brand-identity case study on the owner's Webflow portfolio | A | `[CONFIRM]` |
| Group Three | Brand-identity case study on the owner's Webflow portfolio | A | `[CONFIRM]` |
| Amanah Secure Packaging | Brand colour palette system | A | `[CONFIRM]` (scope may be too narrow for a full case study) |
| Pure Nutrition Pakistan | Social media content | A | `[CONFIRM]` (social content may not fit the premium positioning) |
| Grace Store (gracestore.pk) | Owner-operated Shopify store | B | `[CONFIRM]` (own business, so decide how to present it) |
| Other owner-run stores | Mentioned in reporting work | B | `[CONFIRM]` |
| Whatsport | Shopify WhatsApp chat app built under the Imagyn Studios Partner account | B / C | `[CONFIRM]` |
| Imagyn Reviews | Flagship owned product | C | `[CONFIRMED]` as product; details `[CONFIRM]` |

A pitch that didn't turn into delivered work is **not** a case study.

### 5.3 Selection criteria for launch `[PROPOSED]`

1. Quality of the work and of the available imagery (both must be high).
2. Relevance to the target audiences ([01 §4](01-BUSINESS-STRATEGY.md#4-audiences)).
3. Coverage: aim for at least one strong project per pillar.
4. Client permission secured.
5. Recency: recent work represents the studio better than old work.

Target at launch: **4–8 deep case studies** rather than many shallow ones `[PROPOSED]`.
