import type { Metadata } from "next";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/ui/Button";
import { approachPrinciples, engagementSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Studio | Imagyn Studios",
  description: "Imagyn is an independent, design-first creative and technology studio based in Pakistan, working with clients internationally.",
  alternates: { canonical: "/studio" },
};

export default function StudioPage() {
  return (
    <div className="bg-[var(--color-bg)]">
      {/* Header */}
      <div className="pt-32 pb-16 sm:pt-40">
        <Container width="chrome">
          <h1 className="max-w-[34ch] text-[length:var(--font-size-hero)] font-light leading-[var(--leading-hero)] tracking-[var(--tracking-hero)]">
            Independent, senior-led, and built around one practice.
          </h1>
          <p className="mt-6 max-w-2xl text-[length:var(--font-size-body-lg)] leading-relaxed text-[color:var(--color-text-muted)]">
            Imagyn is an independent studio based in Pakistan, working with clients internationally.
            We combine creative strategy, brand identity, digital commerce and technology to build
            distinctive brands and digital products.
          </p>
        </Container>
      </div>

      {/* Principles */}
      <div
        className="bg-[var(--color-bg-teal)] py-[var(--space-section)]"
        style={{ borderRadius: "var(--radius-section) var(--radius-section) 0 0" }}
      >
        <Container width="chrome">
          <p className="label mb-8">What we believe</p>
          <div className="grid gap-12 lg:grid-cols-3">
            {approachPrinciples.map((principle) => (
              <div key={principle.title}>
                <h2 className="text-[length:var(--font-size-h3)] font-light leading-tight tracking-tight">
                  {principle.title}
                </h2>
                <p className="mt-4 text-[length:var(--font-size-body)] leading-relaxed text-[color:var(--color-text-muted)]">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* Engagement */}
      <div className="py-[var(--space-section)]">
        <Container width="chrome">
          <p className="label mb-4">How we work</p>
          <h2 className="text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)]">
            Simple and direct
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {engagementSteps.map((step, i) => (
              <div key={step.title} className="rounded-[var(--radius-xl)] bg-[var(--color-bg-elevated)] p-6">
                <p className="text-[length:var(--font-size-micro)] text-[color:var(--color-text-faint)]">0{i + 1}</p>
                <h3 className="mt-2 text-[length:var(--font-size-body)] font-medium">{step.title}</h3>
                <p className="mt-2 text-[length:var(--font-size-small)] leading-relaxed text-[color:var(--color-text-muted)]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* CTA */}
      <section
        className="bg-[var(--color-bg-light)] py-[var(--space-section)]"
        style={{ borderRadius: "var(--radius-section) var(--radius-section) 0 0" }}
      >
        <Container className="flex flex-col items-center text-center">
          <h2 className="max-w-[16ch] text-[length:var(--font-size-display)] font-light leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[color:var(--color-text-on-light)]">
            Have something worth designing?
          </h2>
          <p className="mt-6 max-w-md text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted-on-light)]">
            Tell us about the brand, the store or the product, and we&apos;ll come back with how
            we&apos;d approach it.
          </p>
          <Button href="/contact" variant="dark" className="mt-10">
            Start a project
          </Button>
        </Container>
      </section>
    </div>
  );
}
