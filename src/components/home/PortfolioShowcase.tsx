"use client";

import { Container } from "@/components/primitives/Container";
import { LoopShowcaseCarousel } from "@/components/home/LoopShowcaseCarousel";
import type { ShowcaseCard } from "@/types/content";
import { useReveal } from "@/lib/use-reveal";

/**
 * Homepage portfolio section 1 — branding and identity work.
 *
 * Replaces the former `Showcase` + `SelectedWork` pair, which ran back to
 * back, repeated the same artwork in both, and whose cards linked to slugs
 * that had no route (D-035).
 *
 * Design hierarchy, in the owner's stated order:
 *  1. The existing Shopify-inspired IMAGYN system is the master reference.
 *     Every colour, radius, size, duration and easing is an existing token;
 *     the teal panel, rounded section top and section rhythm are the
 *     approved shell, unchanged.
 *  2. MarkaWorks informs the *interaction* only — see `ShowcaseCarousel`.
 *     None of its palette, type or UI is reproduced.
 *  3. Incroy informs the restraint: captions sit below the frame rather than
 *     in a scrim over the artwork (which D-033 requires anyway).
 */
interface PortfolioShowcaseProps {
  cards: ShowcaseCard[];
  headingLead: string;
  headingRest: string;
  actionLabel: string;
}

export function PortfolioShowcase({ cards, headingLead, headingRest, actionLabel }: PortfolioShowcaseProps) {
  const headingRef = useReveal(0.1);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative -mt-1 scroll-mt-[var(--header-height)] bg-[var(--color-bg-teal)] pb-[var(--space-section)] pt-[var(--space-section-sm)]"
      style={{ borderRadius: "var(--radius-section) var(--radius-section) 0 0" }}
    >
      <Container width="chrome">
        <div
          ref={headingRef}
          className="opacity-0 transition-opacity duration-[var(--duration-slow)] ease-[var(--ease-out)] [&.revealed]:opacity-100"
        >
          <h2
            id="work-heading"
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
        <LoopShowcaseCarousel
          cards={cards}
          id="branding-carousel"
          label="Branding and identity work"
          action={{ href: "/work", label: actionLabel }}
        />
      </div>
    </section>
  );
}
