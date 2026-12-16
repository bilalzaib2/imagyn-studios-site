"use client";

import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/ui/Button";
import { useReveal } from "@/lib/use-reveal";

interface StudioTeaserProps {
  heading: string;
  body: string;
  buttonLabel: string;
}

export function StudioTeaser({ heading, body, buttonLabel }: StudioTeaserProps) {
  const ref = useReveal(0.1);

  return (
    <section className="bg-[var(--color-bg-teal)] py-[var(--space-section)]">
      <Container>
        <div
          ref={ref}
          className="mx-auto max-w-3xl text-center opacity-0 translate-y-6 transition-all duration-700 ease-out [&.revealed]:opacity-100 [&.revealed]:translate-y-0"
        >
          <h2 className="text-[length:var(--font-size-display)] font-light leading-[var(--leading-display)] tracking-[var(--tracking-display)]">
            {heading}
          </h2>
          <p className="mt-6 text-[length:var(--font-size-body-lg)] leading-[var(--leading-body)] text-[color:var(--color-text-muted)]">
            {body}
          </p>
          <Button href="/studio" variant="outline" className="mt-10">
            {buttonLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}
