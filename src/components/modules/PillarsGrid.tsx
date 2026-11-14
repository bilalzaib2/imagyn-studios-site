import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/motion/Reveal";
import { pillars } from "@/lib/content";

/**
 * A continuous index, not three identical cards — each row full-width,
 * separated by a grid rule line (docs/REDESIGN-ART-DIRECTION.md §8).
 */
export function PillarsGrid() {
  return (
    <Section aria-labelledby="pillars-heading" className="border-t border-[var(--color-border)]">
      <Container>
        <h2 id="pillars-heading" className="max-w-2xl text-[length:var(--font-size-h2)] font-medium leading-[1.05] tracking-tight">
          One studio. Three connected capabilities.
        </h2>

        <ul className="mt-16 flex flex-col">
          {pillars.map((pillar, i) => (
            <li key={pillar.slug} className="border-t border-[var(--color-border)] py-8 last:border-b">
              <Reveal delay={i * 80}>
                <Link
                  href={`/services/${pillar.slug}`}
                  className="group flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="text-[length:var(--font-size-h3)] font-medium leading-tight group-hover:text-[color:var(--color-accent)]">
                      {pillar.name}
                    </h3>
                    <p className="mt-2 max-w-md text-[length:var(--font-size-small)] text-[color:var(--color-ink-muted)]">
                      {pillar.tagline}
                    </p>
                  </div>
                  <span className="shrink-0 text-[length:var(--font-size-small)] font-medium underline underline-offset-4 decoration-[var(--color-ink-faint)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:text-[color:var(--color-accent)] group-hover:decoration-[var(--color-accent)]">
                    Explore →
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
