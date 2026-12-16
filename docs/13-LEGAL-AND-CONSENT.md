# 13 — Legal pages, cookie consent and owner review

> Status: `[PROPOSED]` drafts for legal review. Written 2026-11-15. Not legal advice, and not a guarantee of
> compliance in any jurisdiction.

## What exists

| Page | Route | Editable in Sanity |
|---|---|---|
| Privacy Policy | `/privacy` | `legalPage` (kind `privacy`) |
| Terms of Use | `/terms` | `legalPage` (kind `terms`) |
| Cookie Policy | `/cookies` | `legalPage` (kind `cookies`) |
| Accessibility Statement | `/accessibility` | `legalPage` (kind `accessibility`) |

Text, headings, bullets, the last-updated date, the draft notice and SEO are fields. Local drafts live in
`src/lib/legal-copy.ts` and are the fallback if Sanity is off or a field is empty. Each document also carries an
**Owner review** list (Studio only, never rendered) of the facts that could not be verified.

The footer carries a discreet Legal group (all four pages, plus **Cookie preferences**), editable in Site settings.

## Facts the drafts are based on (verified from the repository)

- No analytics, advertising or tracking scripts are installed, and the site sets no cookies.
- Its only browser storage is the visitor's cookie choice (`localStorage`, key `imagyn-consent`).
- The enquiry form runs in the browser and **does not send or store anything yet**.
- Hosting is Vercel. The typeface (Inter) is served from the site's own domain.
- Supplied by the owner: contact email `hello@imagyn.co`; office address "Five Star Building, near Chase Up,
  Faisalabad 38000, Pakistan"; the studio is based in Pakistan and works internationally.

## Cookie consent

- Categories: Essential (always on), Analytics, Marketing. Choices: Accept all, Reject optional, Customize.
- Google Analytics 4 and the Meta Pixel are **not configured**. Setting `NEXT_PUBLIC_GA_MEASUREMENT_ID` and/or
  `NEXT_PUBLIC_META_PIXEL_ID` enables the loader; each script is added only after consent to its category, is
  stopped on withdrawal, and its cookies (`_ga*`, `_fbp`, `_fbc`) are removed.
- With no optional service configured the banner is not shown (the footer control still opens the panel).
- Bump `CONSENT_VERSION` in `src/lib/consent.ts` to ask every visitor again.

## Open items for the owner (also listed inside each Sanity document)

1. Legal entity name, registration number, and whether the office address is also the registered address.
2. Which laws apply (GDPR, UK GDPR, CCPA/CPRA, Pakistani law, accessibility law) and the rights/lawful bases to state.
3. Governing law and venue for disputes (Terms). Nothing was assumed.
4. Retention periods for enquiry data and server logs (Privacy). Nothing was assumed.
5. Whether `hello@imagyn.co` is the right address for privacy requests, legal notices and accessibility feedback.
6. The service that will receive enquiry-form submissions. Update the Privacy Policy **before** connecting it.
7. Whether Sanity's image CDN will serve images in production (then name it in the Privacy Policy).
8. Whether GA4 and/or the Meta Pixel will be used; if so, list their cookies and providers.
9. Whether to add a pause button to the homepage carousel (listed as a known accessibility limitation).
10. Turn off each page's **draft notice** once it has been reviewed and approved.
