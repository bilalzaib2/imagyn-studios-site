"use client";

import { useRef, type CSSProperties } from "react";
import { Container } from "@/components/primitives/Container";
import { AccentText } from "@/components/ui/AccentText";
import { WordReveal } from "@/components/motion/WordReveal";
import { useScrollProgress } from "@/lib/use-scroll-progress";
import { homeBand } from "@/lib/content";

/**
 * Spec §6 row 3: Incroy's full-bleed colour band, in ink. The top edge
 * arrives as a convex curve that flattens as the band rises into view; the
 * bottom edge curves back as it leaves. Two 1px sentinels measure the
 * edges, and the radii are pure CSS from their progress values.
 */
export function InkBand() {
  const band = useRef<HTMLElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);
  useScrollProgress(top, { start: 1, end: 0.3, target: band, property: "--p-top" });
  useScrollProgress(bottom, { start: 0.7, end: 0.2, target: band, property: "--p-bottom" });

  const curve = (v: string) => `50% calc(${v} * var(--band-curve))`;

  return (
    <section
      ref={band}
      aria-label="Studio"
      className="relative bg-[var(--color-ink)] py-[var(--space-section)] text-[color:var(--color-paper)]"
      style={
        {
          "--accent-color": "var(--color-paper-dim)",
          borderTopLeftRadius: curve("(1 - var(--p-top, 1))"),
          borderTopRightRadius: curve("(1 - var(--p-top, 1))"),
          borderBottomLeftRadius: curve("var(--p-bottom, 0)"),
          borderBottomRightRadius: curve("var(--p-bottom, 0)"),
        } as CSSProperties
      }
    >
      <div ref={top} aria-hidden="true" className="absolute inset-x-0 top-0 h-px" />
      <Container className="flex flex-col items-center text-center">
        <h2 className="max-w-[14ch] text-[length:var(--font-size-statement)] leading-[var(--leading-statement)] tracking-[var(--tracking-display)]">
          <AccentText text={homeBand.heading} />
        </h2>
        <WordReveal
          text={homeBand.body}
          start={0.85}
          end={0.45}
          className="mt-14 max-w-[36rem] text-[length:var(--font-size-body-lg)] leading-[var(--leading-body)]"
        />
      </Container>
      <div ref={bottom} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px" />
    </section>
  );
}
