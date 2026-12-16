import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/ui/Button";
import { getSiteContent } from "@/lib/cms";

export async function generateMetadata(): Promise<Metadata> {
  const { studio } = await getSiteContent();
  return pageMetadata(studio.seo.title, studio.seo.description, "/studio");
}

export default async function StudioPage() {
  const { studio } = await getSiteContent();
  return (
    <div className="bg-[var(--color-bg)]">
      {/* Header */}
      <div className="pt-32 pb-16 sm:pt-40">
        <Container width="chrome">
          <h1 className="max-w-[34ch] text-[length:var(--font-size-hero)] font-light leading-[var(--leading-hero)] tracking-[var(--tracking-hero)]">
            {studio.heading}
          </h1>
          <p className="mt-6 max-w-2xl text-[length:var(--font-size-body-lg)] leading-relaxed text-[color:var(--color-text-muted)]">
            {studio.intro}
          </p>
        </Container>
      </div>

      {/* Principles */}
      <div
        className="bg-[var(--color-bg-teal)] py-[var(--space-section)]"
        style={{ borderRadius: "var(--radius-section) var(--radius-section) 0 0" }}
      >
        <Container width="chrome">
          <p className="label mb-8">{studio.principlesLabel}</p>
          <div className="grid gap-12 lg:grid-cols-3">
            {studio.principles.map((principle) => (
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
          <p className="label mb-4">{studio.processLabel}</p>
          <h2 className="text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)]">
            {studio.processHeading}
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {studio.processSteps.map((step, i) => (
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
            {studio.ctaHeading}
          </h2>
          <p className="mt-6 max-w-md text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted-on-light)]">
            {studio.ctaBody}
          </p>
          <Button href="/contact" variant="dark" className="mt-10">
            {studio.ctaButtonLabel}
          </Button>
        </Container>
      </section>
    </div>
  );
}
