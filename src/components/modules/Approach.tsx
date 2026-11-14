import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { approachPrinciples } from "@/lib/content";

/**
 * Heading + link row, then image (left) + principle list (right) —
 * matches REF-007's approach section composition (confirmed first-hand).
 */
export function Approach() {
  return (
    <Section aria-labelledby="approach-heading" className="border-t border-[var(--color-border)]">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="approach-heading"
            className="max-w-xl text-[length:var(--font-size-h2)] font-medium leading-[1.05] tracking-tight"
          >
            Independent, senior-led, and built around one practice.
          </h2>
          <Button href="/studio" variant="text">
            More about us →
          </Button>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative aspect-[4/5] overflow-hidden bg-[var(--color-paper-raised)]">
            <Image
              src="/stock/studio-atrium.jpg"
              alt="Sunlit atrium with wooden furniture and a high glass ceiling"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>

          <ul className="flex flex-col gap-10">
            {approachPrinciples.map((principle, i) => (
              <li key={principle.title}>
                <Reveal delay={i * 100}>
                  <h3 className="text-[length:var(--font-size-h3)] font-medium leading-tight">{principle.title}</h3>
                  <p className="mt-2 max-w-md text-[length:var(--font-size-small)] text-[color:var(--color-ink-muted)]">
                    {principle.body}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
