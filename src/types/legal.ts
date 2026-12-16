import type { SeoCopy } from "@/types/site-content";

export type LegalKind = "privacy" | "terms" | "cookies" | "accessibility";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

/**
 * A policy page. Plain structured text (heading, paragraphs, optional
 * bullets), so the owner can edit every word and date in Sanity without a
 * page builder. `ownerReview` is for the owner only and is never rendered.
 */
export interface LegalPageContent {
  kind: LegalKind;
  title: string;
  summary: string;
  /** ISO date, YYYY-MM-DD. */
  lastUpdated: string;
  showDraftNotice: boolean;
  draftNotice: string;
  sections: LegalSection[];
  ownerReview: string[];
  seo: SeoCopy;
}
