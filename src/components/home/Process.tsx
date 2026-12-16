"use client";

import { Container } from "@/components/primitives/Container";
import type { TitledText } from "@/types/site-content";
import { useReveal } from "@/lib/use-reveal";

export function Process({ heading, steps }: { heading: string; steps: TitledText[] }) {
  const ref = useReveal(0.08);

  return (
    <section
      aria-labelledby="process-heading"
      className="bg-[var(--color-bg)] py-[var(--space-section)]"
    >
      <Container width="chrome">
        <div
          ref={ref}
          className="opacity-0 translate-y-6 transition-all duration-700 ease-out [&.revealed]:opacity-100 [&.revealed]:translate-y-0"
        >
          <h2
            id="process-heading"
            className="max-w-[16ch] text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)]"
          >
            {heading}
          </h2>

          <ol className="mt-14 md:mt-20">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="grid gap-x-[var(--grid-gap)] gap-y-4 border-b border-white/70 py-8 md:grid-cols-12 md:items-baseline md:py-10"
              >
                <span className="text-[length:var(--font-size-h4)] font-light text-[color:var(--color-numeral)] md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)] md:col-span-6">
                  {step.title}
                </h3>
                <p className="max-w-[36ch] text-[length:var(--font-size-body-lg)] leading-[var(--leading-body)] text-[color:var(--color-text-muted)] md:col-span-4 md:col-start-9">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
