# 00 — Documentation Index

Project: IMAGYN Studios website (imagyn.co) · Last updated: 2026-10-30

## How to use these documents

- **[CLAUDE.md](../CLAUDE.md)** is the master instruction file. It wins over any other document if they disagree, until the conflict is fixed.
- **[DECISION-LOG.md](DECISION-LOG.md)** records decisions in date order. A newer entry there overrides older wording in a numbered doc, and the numbered doc must then be updated to match.
- The numbered documents follow the project's logic: business → website → brand → services → structure → look → research → build → content → plan.

## Status labels

| Tag | Meaning | Can it be built on? |
|---|---|---|
| `[CONFIRMED]` | Decided and approved by the owner | Yes |
| `[PROPOSED]` | Claude's recommendation, not approved | Only as a draft, clearly marked |
| `[PENDING]` | Open decision, no recommendation chosen | No |
| `[CONFIRM]` | A fact that needs owner verification before public use | Not in public copy |

## Document map

| # | Document | Primary question it answers | Main dependencies |
|---|---|---|---|
| 01 | [Business Strategy](01-BUSINESS-STRATEGY.md) | What is Imagyn and who does it serve? | — |
| 02 | [Website Strategy](02-WEBSITE-STRATEGY.md) | What must the website achieve? | 01 |
| 03 | [Brand Positioning](03-BRAND-POSITIONING.md) | How should Imagyn be understood? | 01, 02 |
| 04 | [Services & Capabilities](04-SERVICES-AND-CAPABILITIES.md) | What exactly does Imagyn offer? | 01 |
| 05 | [Sitemap & Content Architecture](05-SITEMAP-AND-CONTENT-ARCHITECTURE.md) | What pages exist, and what goes on them? | 02, 03, 04 |
| 06 | [Creative Direction](06-CREATIVE-DIRECTION.md) | How should it look, read and move? | 03, 07 |
| 07 | [Design References](07-DESIGN-REFERENCES.md) | What have we learned from research? | 06 |
| 08 | [Technical Architecture](08-TECHNICAL-ARCHITECTURE.md) | How will it be built and hosted? | 05, 06, 09 |
| 09 | [CMS & Portfolio Structure](09-CMS-AND-PORTFOLIO-STRUCTURE.md) | How is content modelled and managed? | 04, 05 |
| 10 | [Project Roadmap](10-PROJECT-ROADMAP.md) | In what order, with which approvals? | All |
| 11 | [Design Specification](11-DESIGN-SPECIFICATION.md) | Incroy-led rebuild: system, pages, assets, motion (awaiting approval) | Design, build |
| — | [Decision Log](DECISION-LOG.md) | What has been decided, and what is still open? | All |

## Maintenance rules

1. When a decision changes, update the relevant doc **and** add a decision-log entry in the same session.
2. Keep each fact in one home and link to it from elsewhere. For example, pillars and services live in 04, pages live in 05, phases live in 10.
3. Update the "Last updated" line when you edit a doc.
4. Research findings go in 07 only after they have been observed first-hand (visited, screenshotted, analysed). Never from memory.
- [12 — CMS Architecture (Sanity-ready)](12-CMS-ARCHITECTURE.md) — the content model, the `src/lib/projects.ts` swap seam, and the exact steps to connect Sanity later (D-040).
