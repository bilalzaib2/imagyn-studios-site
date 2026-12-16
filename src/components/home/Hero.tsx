import type { CSSProperties } from "react";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/ui/Button";

const rise = (step: number) => ({ "--delay": `${step * 80}ms` }) as CSSProperties;

interface HeroProps {
  heading: string;
  intro: string;
  primaryLabel: string;
  secondaryLabel: string;
}

export function Hero({ heading, intro, primaryLabel, secondaryLabel }: HeroProps) {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[var(--color-bg)] pt-[var(--header-height)]">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 65% at 70% 40%, rgba(18, 104, 84, 0.42) 0%, rgba(10, 62, 50, 0.22) 38%, transparent 72%)",
        }}
      />

      <Container width="chrome" className="relative py-[var(--space-section)]">
        <h1
          className="animate-rise max-w-[15ch] text-[length:var(--font-size-hero-home)] font-light leading-[var(--leading-hero)] tracking-[var(--tracking-hero)]"
          style={rise(0)}
        >
          {heading}
        </h1>

        <p
          className="animate-rise mt-6 max-w-[34em] text-[length:var(--font-size-hero-lead)] lg:mt-8 leading-[var(--leading-body)] text-[color:var(--color-text-muted)]"
          style={rise(1)}
        >
          {intro}
        </p>

        <div className="animate-rise mt-10 flex flex-wrap items-center gap-4 lg:mt-12" style={rise(2)}>
          <Button href="#work" variant="primary">
            {primaryLabel}
          </Button>
          <Button href="/contact" variant="outline">
            {secondaryLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}
