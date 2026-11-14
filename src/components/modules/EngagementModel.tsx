import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import { engagementSteps } from "@/lib/content";

export function EngagementModel() {
  return (
    <Section aria-labelledby="engagement-heading" compact className="border-t border-[var(--color-border)]">
      <Container>
        <h2 id="engagement-heading" className="max-w-xl text-[length:var(--font-size-h2)] font-medium leading-[1.05] tracking-tight">
          How a project with Imagyn starts.
        </h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {engagementSteps.map((step, index) => (
            <li key={step.title}>
              <span className="text-[length:var(--font-size-micro)] text-[color:var(--color-ink-faint)]">0{index + 1}</span>
              <h3 className="mt-3 text-[length:var(--font-size-h3)] font-medium leading-tight">{step.title}</h3>
              <p className="mt-2 text-[length:var(--font-size-small)] text-[color:var(--color-ink-muted)]">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
