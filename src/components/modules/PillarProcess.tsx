import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import type { ProcessStep } from "@/types/content";
import { cn } from "@/lib/cn";

interface PillarProcessProps {
  steps: ProcessStep[];
  /** Distinct per-pillar layout so the three service pages don't read as one template re-skinned (owner instruction, 2026-11-08). */
  layout: "row" | "stacked" | "numbered-list";
}

export function PillarProcess({ steps, layout }: PillarProcessProps) {
  return (
    <Section compact className="border-t border-[var(--color-border)]" aria-label="Process">
      <Container>
        <p className="text-[length:var(--font-size-micro)] text-[color:var(--color-ink-faint)]">
          How it works
        </p>

        {layout === "row" && (
          <ol className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="text-[length:var(--font-size-micro)] text-[color:var(--color-ink-faint)]">0{index + 1}</span>
                <h3 className="mt-3 text-[length:var(--font-size-h3)] font-medium leading-tight">{step.title}</h3>
                <p className="mt-2 text-[length:var(--font-size-small)] text-[color:var(--color-ink-muted)]">{step.body}</p>
              </li>
            ))}
          </ol>
        )}

        {layout === "stacked" && (
          <ol className="mt-8 flex flex-col">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className={cn(
                  "grid gap-4 border-t border-[var(--color-border)] py-6 sm:grid-cols-[8rem_1fr] sm:items-baseline",
                  index === steps.length - 1 && "border-b",
                )}
              >
                <h3 className="text-[length:var(--font-size-h3)] font-medium leading-tight">{step.title}</h3>
                <p className="text-[length:var(--font-size-small)] text-[color:var(--color-ink-muted)]">{step.body}</p>
              </li>
            ))}
          </ol>
        )}

        {layout === "numbered-list" && (
          <ol className="mt-8 flex max-w-2xl flex-col gap-8">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-6">
                <span className="text-[length:var(--font-size-h2)] font-medium leading-none text-[color:var(--color-accent)]">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-[length:var(--font-size-h3)] font-medium leading-tight">{step.title}</h3>
                  <p className="mt-2 text-[length:var(--font-size-small)] text-[color:var(--color-ink-muted)]">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </Container>
    </Section>
  );
}
