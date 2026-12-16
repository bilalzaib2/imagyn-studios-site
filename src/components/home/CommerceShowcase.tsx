"use client";

import { Container } from "@/components/primitives/Container";
import { ShowcaseCarousel } from "@/components/home/ShowcaseCarousel";
import type { ShowcaseCard } from "@/types/content";
import { useReveal } from "@/lib/use-reveal";

/**
 * Homepage portfolio section 2 — live Shopify storefronts, directly below
 * the branding work.
 *
 * A separate section rather than extra cards in the branding carousel: the
 * work is a different kind (a running shop you can visit, not a case study)
 * and a desktop capture needs a landscape frame, not the 4:5 one brand
 * artwork sits in. It shares the carousel, tokens, spacing, typography,
 * caption treatment and motion, so the two read as one site.
 *
 * Every card links out to the live shop, and the brand's own mark is part
 * of that link. Screenshots are real captures (2026-11-14), never rendered
 * or invented pages — CLAUDE.md §6.
 */
interface CommerceShowcaseProps {
  cards: ShowcaseCard[];
  headingLead: string;
  headingRest: string;
}

export function CommerceShowcase({ cards, headingLead, headingRest }: CommerceShowcaseProps) {
  const headingRef = useReveal(0.1);

  return (
    <section
      id="storefronts"
      aria-labelledby="storefronts-heading"
      className="relative -mt-1 scroll-mt-[var(--header-height)] bg-[var(--color-bg)] pb-[var(--space-section)] pt-[var(--space-section-sm)]"
      style={{ borderRadius: "var(--radius-section) var(--radius-section) 0 0" }}
    >
      <Container width="chrome">
        <div
          ref={headingRef}
          className="opacity-0 transition-opacity duration-[var(--duration-slow)] ease-[var(--ease-out)] [&.revealed]:opacity-100"
        >
          <h2
            id="storefronts-heading"
            className="max-w-[20ch] text-[length:var(--font-size-display)] font-light leading-[var(--leading-display)] tracking-[var(--tracking-display)]"
          >
            <span className="text-white">{headingLead}</span>{" "}
            <span className="text-[color:var(--color-text-muted)]">
              {headingRest}
            </span>
          </h2>
        </div>
      </Container>

      <div className="mt-12 md:mt-16">
        <ShowcaseCarousel
          cards={cards}
          id="storefront-carousel"
          label="Live Shopify storefronts"
          frame="landscape"
        />
      </div>
    </section>
  );
}
