import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import { Button } from "@/components/ui/Button";
import { serviceGroups } from "@/lib/content";
import type { Pillar } from "@/types/content";
import { cn } from "@/lib/cn";

interface PillarFeatureProps {
  pillar: Pillar;
  reversed?: boolean;
  /** Only true for the AI & Digital Products instance — Imagyn Reviews needs its own visibility, not a sub-bullet (D-015/D-021/D-024). */
  showImagynReviews?: boolean;
}

export function PillarFeature({ pillar, reversed, showImagynReviews }: PillarFeatureProps) {
  const groups = serviceGroups[pillar.slug];

  return (
    <Section aria-labelledby={`${pillar.slug}-heading`} compact className="border-t border-[var(--color-border)]">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className={cn(reversed && "lg:order-2")}>
            <h2
              id={`${pillar.slug}-heading`}
              className="text-[length:var(--font-size-h2)] font-medium leading-[1.05] tracking-tight"
            >
              {pillar.name}
            </h2>
            <p className="mt-4 max-w-md text-[length:var(--font-size-body-lg)] text-[color:var(--color-ink-muted)]">
              {pillar.description}
            </p>
            <Button href={`/services/${pillar.slug}`} variant="outline" className="mt-8">
              See {pillar.shortName}
            </Button>
          </div>

          <div className={cn("grid gap-x-8 gap-y-6 sm:grid-cols-2", reversed && "lg:order-1")}>
            {groups.map((group) => (
              <div key={group.title}>
                <p className="text-[length:var(--font-size-micro)] text-[color:var(--color-ink-faint)]">
                  {group.title}
                </p>
                <ul className="mt-3 flex flex-col gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-[length:var(--font-size-small)]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {showImagynReviews && (
          <div className="mt-16 flex flex-col items-start gap-6 rounded-sm border border-[var(--color-border)] bg-[var(--color-paper-raised)] p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[length:var(--font-size-micro)] text-[color:var(--color-ink-faint)]">
                Our own product
              </p>
              <h3 className="mt-3 text-[length:var(--font-size-h3)] font-medium leading-tight">Imagyn Reviews</h3>
              <p className="mt-2 max-w-lg text-[length:var(--font-size-small)] text-[color:var(--color-ink-muted)]">
                The flagship product of AI &amp; Digital Products, designed, built and run by
                Imagyn Studios. A separate website and infrastructure; details to follow once
                confirmed for public use (docs/04 §4.1).
              </p>
            </div>
            <Button href="/services/ai-digital-products#imagyn-reviews" variant="solid">
              About Imagyn Reviews
            </Button>
          </div>
        )}
      </Container>
    </Section>
  );
}
