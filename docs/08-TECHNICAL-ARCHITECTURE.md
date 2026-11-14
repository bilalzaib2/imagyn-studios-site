# 08 — Technical Architecture

Last updated: 2026-10-30 · Related: [09 CMS](09-CMS-AND-PORTFOLIO-STRUCTURE.md) · [06 Creative Direction](06-CREATIVE-DIRECTION.md) · [10 Roadmap](10-PROJECT-ROADMAP.md)

> **Nothing is installed or initialised.** This is a plan for Phase 7 onwards. Version numbers and packages are confirmed at the start of Phase 7, against the then-current stable releases. Coding standards live in [CLAUDE.md §10](../CLAUDE.md).

---

## 1. Stack

| Layer | Choice | Status | Notes |
|---|---|---|---|
| Framework | **Next.js 16.4.5**, App Router | `[CONFIRMED]` | React Server Components by default; scaffolded 2026-11-07 (D-023) |
| Language | **TypeScript 5**, strict mode | `[CONFIRMED]` | |
| Styling | **Tailwind CSS v4** | `[CONFIRMED]` | Design tokens as CSS custom properties in `src/app/globals.css` — see §3 |
| React | **19.3.0** | `[CONFIRMED]` | Installed with the Next.js 16 scaffold |
| CMS | **Sanity** | `[CONFIRMED]` | Not yet installed/wired — Phase 8. Content model `[PENDING]`, see [09](09-CMS-AND-PORTFOLIO-STRUCTURE.md) |
| Hosting | **Vercel** | `[CONFIRMED]` | Plan `[PENDING]`, see §6. No deployment yet |
| Source control | **GitHub** | `[CONFIRMED]` | `bilalzaib2/imagyn-studios-site`, see §7. No commits yet |
| Package manager | **npm** | `[CONFIRMED]` | Already present with Node, no extra install; `package-lock.json` committed when the owner approves commits |
| Node.js | **22.23.1** (locally installed) | `[CONFIRMED]` | Pin via `.nvmrc` / `engines` is still `[PROPOSED]`/not yet added |
| Motion | GSAP **or** Motion (Framer Motion) | `[PENDING]` | Decided after the motion language is defined (Phase 4/6). GSAP suits complex scroll-driven timelines; Motion suits component-level and layout transitions in React. Avoid shipping both |
| Smooth scroll | e.g. Lenis | `[PENDING]` | Only if it keeps native scrolling, keyboard and accessibility behaviour intact |
| Linting/formatting | ESLint + Prettier | `[PROPOSED]` | |
| Testing | Playwright (e2e + visual snapshots), axe (accessibility), Lighthouse CI | `[PROPOSED]` | |

## 2. Architecture overview `[PROPOSED]`

```text
                ┌──────────────────────────┐
  Editors ─────▶│  Sanity Studio (private) │
                └────────────┬─────────────┘
                             │ content (GROQ) + webhooks
                ┌────────────▼─────────────┐
  Visitors ────▶│  Next.js on Vercel       │──▶ Sanity Image CDN (images)
                │  · RSC + static/ISR      │
                │  · Draft mode / preview  │──▶ Form delivery service [PENDING]
                └──────────────────────────┘
```

- **Rendering:** pages are static by default and revalidated on demand when content changes (Sanity webhook → tag-based revalidation). No per-request rendering unless needed.
- **Preview:** Next.js Draft Mode plus Sanity's visual editing / presentation tooling, so editors can preview unpublished case studies. Exact tooling `[PENDING]` (Phase 8).
- **Types:** generate TypeScript types from the Sanity schema and GROQ queries (Sanity TypeGen) so content access is type-safe.
- **Images:** Sanity's image pipeline (hotspot/crop, format conversion, responsive sizes) via `next/image` or the Sanity image URL builder. LQIP/blur placeholders from Sanity metadata.
- **Video:** `[PENDING]`. Options: Sanity file assets (simple, limited streaming), a video platform such as Mux (adaptive streaming, **paid**), or self-hosted MP4 on a CDN. Choose based on how much video the case studies need.
- **Fonts:** self-hosted with `next/font/local`, subset, `font-display: swap`, preload the display face only. Licences must cover web self-hosting.

## 3. Repository structure `[CONFIRMED]` (built 2026-11-07, D-023)

```text
IMAGYN.CO_WEBSITE/
├── CLAUDE.md
├── README.md
├── docs/                      # this documentation
├── package.json / package-lock.json / tsconfig.json / next.config.ts / eslint.config.mjs
├── src/
│   ├── app/                   # routes (App Router) — no (site) group yet, flat until studio-cms exists
│   │   ├── layout.tsx         # root layout: fonts, Nav, Footer, metadata, Organization JSON-LD
│   │   ├── page.tsx           # homepage
│   │   ├── globals.css        # design tokens (colour/type/spacing/motion) + Tailwind v4 import
│   │   ├── sitemap.ts, robots.ts
│   │   ├── work/page.tsx, work/[slug]/page.tsx
│   │   ├── services/page.tsx, services/[slug]/page.tsx
│   │   ├── studio/page.tsx, insights/page.tsx, contact/page.tsx
│   │   └── privacy/page.tsx, terms/page.tsx
│   ├── components/
│   │   ├── primitives/        # Container, Section
│   │   ├── modules/           # Nav, Footer, Hero, SelectedWork, PillarsGrid, PillarFeature,
│   │   │                      # Approach, InsightsTeaser, ContactCta, ContactForm, PageIntro
│   │   └── ui/                # Button
│   ├── lib/                   # content.ts (placeholder content), fonts.ts, site-config.ts, cn.ts
│   └── types/                 # content.ts (Pillar, Project, NavLink, ServiceGroup)
└── public/                    # empty — no real assets yet
```

**Not yet present, by design (future phases):**
- `src/app/api/` — route handlers (revalidate, enquiry delivery) once a form-delivery service is approved (§6).
- `src/app/studio-cms/[[...tool]]/` and `sanity/` — Sanity Studio and schema, Phase 8.
- `tests/` — Playwright/accessibility tests, Phase 9.

**Embedded vs separate Studio `[PENDING]`:** embedding Sanity Studio in the Next.js app (one repo, one deploy) is simplest. Hosting it separately on Sanity's own hosting keeps the public bundle and routes cleaner. Recommendation: embedded, at a non-obvious route, `noindex`, protected by Sanity authentication.

## 4. Performance budget `[PROPOSED]`

| Metric (mobile, field/lab) | Target |
|---|---|
| LCP | < 2.5s |
| INP | < 200ms |
| CLS | < 0.1 |
| Lighthouse Performance / Accessibility / Best Practices / SEO | ≥ 90 / 100 / 100 / 100 (lab, key templates) |
| Homepage JS (compressed, first load) | Budget set in Phase 6 once the motion scope is known |

Tactics: Server Components by default; dynamic import of animation code; image sizes from the CMS; no layout shift from fonts (size-adjusted fallbacks); limit third-party scripts.

## 5. Accessibility and SEO `[PROPOSED]`

- WCAG 2.2 AA target; `prefers-reduced-motion` honoured everywhere ([06 §5.5](06-CREATIVE-DIRECTION.md#55-motion)).
- Metadata API for per-page titles, descriptions and Open Graph images from Sanity. Dynamic OG images `[PENDING]`.
- `sitemap.xml` and `robots.txt` generated from CMS content.
- JSON-LD: `Organization`, `WebSite`, `BreadcrumbList`, `CreativeWork` for case studies. Product schema for Imagyn Reviews only with confirmed facts.
- 301 redirects for any existing imagyn.co URLs ([05 §9](05-SITEMAP-AND-CONTENT-ARCHITECTURE.md#9-existing-site-and-seo-migration-confirm)).

## 6. Third-party services and cost approval

`[CONFIRMED]` No paid service is purchased, subscribed to or upgraded without the owner's explicit approval.

| Service | Purpose | Cost note | Status |
|---|---|---|---|
| Vercel | Hosting | Vercel's Hobby plan is intended for personal, non-commercial use. A commercial agency site is likely to need a **paid Pro plan**. Verify current terms and pricing before launch | `[CONFIRM]` plan + approval |
| Sanity | CMS | A free tier exists. Check its limits (users, datasets, API/CDN quotas) against needs | `[PENDING]` |
| Fonts | Typography | Retail web licences may be one-off or traffic-based | `[PENDING]` + approval |
| Form delivery / email | Enquiry form | Many services have free tiers; check limits and data location | `[PENDING]` |
| Analytics | Measurement | Options range from Vercel's built-in analytics to privacy-focused paid tools. Consent requirements depend on the tool | `[PENDING]` |
| Video hosting | Case-study video | Paid if a streaming platform is used | `[PENDING]` |
| Error monitoring | Reliability | Optional | `[PENDING]` |

## 7. Environments, repository and deployment

| Item | Plan | Status |
|---|---|---|
| Git | Repository initialised, branch `main`, **no commits yet** (checked 2026-10-30) | Fact |
| GitHub repo | `origin` → `https://github.com/bilalzaib2/imagyn-studios-site.git`, dedicated to the agency site. Preserve this connection. Visibility: **Public** `[CONFIRMED]` (verified on the repository page, 2026-10-30, D-019). Caution: these docs contain unconfirmed business/personal details (01 §2, 09 §5.2) — review before any commit/push to a public repo | `[CONFIRMED]` |
| Branching | `main` = production; short-lived feature branches; PR previews | `[PROPOSED]` |
| Vercel project | New project, separate from anything Imagyn Reviews uses | `[CONFIRMED]` (separation) |
| Sanity project | New project/dataset, separate from Imagyn Reviews | `[CONFIRMED]` (separation) |
| Environments | Local → Preview (per PR) → Production | `[PROPOSED]` |
| Secrets | Vercel environment variables only; `.env*` files git-ignored | `[PROPOSED]` |
| Production domain | imagyn.co connected **only at Phase 10, with explicit approval**. No DNS changes before then | `[CONFIRMED]` |
| Commits / pushes | Not done by Claude until the owner allows it | `[CONFIRMED]` |

## 8. Separation from Imagyn Reviews `[CONFIRMED]`

No shared repository, Vercel project/team settings changes, Sanity project, database, environment variables, analytics property or DNS records. If an account (e.g. the same Vercel or GitHub account) is shared, work only inside this project's own scope and never modify Imagyn Reviews resources. See [CLAUDE.md §7](../CLAUDE.md).

## 9. Open technical questions

Motion library · smooth scrolling · embedded vs separate Studio · video hosting · form delivery · analytics and consent · Vercel plan · GitHub repo visibility · Tailwind major version (confirmed at Phase 7) · i18n (not planned at launch). All tracked in [DECISION-LOG](DECISION-LOG.md).
