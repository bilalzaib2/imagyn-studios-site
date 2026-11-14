import type { ReactNode } from "react";
import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import { Breadcrumbs } from "@/components/modules/Breadcrumbs";

interface PageIntroProps {
  title: string;
  children?: ReactNode;
  breadcrumbs?: { label: string; href: string }[];
  /** A small control (e.g. the Work page's filter) set on the same row as the heading, right-aligned — matches REF-007's "WORK" + "All Work" row. */
  headingAside?: ReactNode;
}

/**
 * Shared top-of-page heading block for secondary pages. No eyebrow/kicker
 * label above the heading — a hard ban (docs/REDESIGN-ART-DIRECTION.md §15):
 * the heading carries its own weight, and breadcrumbs already give wayfinding.
 *
 * Heading sits at the same oversized "section display" size REF-007 (Oscar)
 * uses for every one of its own secondary-page headers (WORK, SERVICES,
 * a case-study title) — confirmed via getComputedStyle at ~117px on a
 * 1272px viewport, 2026-11-10. Previously this used the much smaller h1
 * scale, which read as a generic page header rather than Oscar's own
 * full-bleed heading treatment.
 */
export function PageIntro({ title, children, breadcrumbs, headingAside }: PageIntroProps) {
  return (
    <Section aria-labelledby="page-heading" className="pt-32 sm:pt-40">
      <Container>
        {breadcrumbs && (
          <div className="mb-6">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h1
            id="page-heading"
            className="max-w-4xl text-[length:var(--font-size-display)] font-medium leading-[0.9] tracking-[var(--tracking-display)]"
          >
            {title}
          </h1>
          {headingAside && <div className="shrink-0 pb-2">{headingAside}</div>}
        </div>
        {children && <div className="mt-8 max-w-xl text-[length:var(--font-size-body-lg)] text-[color:var(--color-ink-muted)]">{children}</div>}
      </Container>
    </Section>
  );
}
