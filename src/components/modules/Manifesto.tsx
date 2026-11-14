import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import { Button } from "@/components/ui/Button";

/** Two-column statement section — small label, large statement, body, link. */
export function Manifesto() {
  return (
    <Section compact className="border-t border-[var(--color-border)]">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <p className="text-[length:var(--font-size-small)] text-[color:var(--color-ink-muted)]">
          Imagyn Studios, design-first, built to ship.
        </p>

        <div>
          <h2 className="max-w-xl text-[length:var(--font-size-h2)] font-medium leading-[1.05] tracking-tight">
            Where design discipline meets working software.
          </h2>
          <p className="mt-6 max-w-xl text-[length:var(--font-size-body-lg)] text-[color:var(--color-ink-muted)]">
            We treat a brand identity, a Shopify storefront and a product launch as the same kind
            of problem: understand it clearly, design it with intent, then build it well enough to
            ship. The studio works across all three because the craft underneath doesn&rsquo;t change.
          </p>
          <Button href="/studio" variant="text" className="mt-8">
            More about us →
          </Button>
        </div>
      </Container>
    </Section>
  );
}
