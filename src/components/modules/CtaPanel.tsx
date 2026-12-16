import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/ui/Button";

interface CtaPanelProps {
  heading: string;
  body: string;
  buttonLabel?: string;
}

export function CtaPanel({ heading, body, buttonLabel = "Start a project" }: CtaPanelProps) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-[var(--color-bg-light)] py-[var(--space-section)]"
      style={{ borderRadius: "var(--radius-section) var(--radius-section) 0 0" }}
    >
      <Container className="flex flex-col items-center text-center">
        <h2
          id="cta-heading"
          className="max-w-[16ch] text-[length:var(--font-size-display)] font-light leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[color:var(--color-text-on-light)]"
        >
          {heading}
        </h2>
        <p className="mt-6 max-w-[var(--measure)] text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted-on-light)]">
          {body}
        </p>
        <Button href="/contact" variant="dark" className="mt-10">
          {buttonLabel}
        </Button>
      </Container>
    </section>
  );
}
