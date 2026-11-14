import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import { Button } from "@/components/ui/Button";

/** Closing CTA — text + image, matching REF-007's closing-section proportions. */
export function ContactCta() {
  return (
    <Section aria-labelledby="contact-cta-heading" className="border-t border-[var(--color-border)]">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="flex flex-col items-start gap-8">
          <h2
            id="contact-cta-heading"
            className="max-w-lg text-[length:var(--font-size-h2)] font-medium leading-[1.05] tracking-tight"
          >
            Have a brand, a store or a product to build?
          </h2>
          <p className="max-w-md text-[length:var(--font-size-body-lg)] text-[color:var(--color-ink-muted)]">
            Tell us about it. We&rsquo;ll ask a few questions, understand the scope, and respond
            with next steps.
          </p>
          <Button href="/contact" variant="solid">
            Start a project
          </Button>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-paper-raised)]">
          <Image
            src="/stock/studio-skylight.jpg"
            alt="A geometric glass skylight above a modern stairwell"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </Section>
  );
}
