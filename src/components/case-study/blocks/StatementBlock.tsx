import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudyBlock } from "@/types/content";

type StatementBlockProps = Extract<CaseStudyBlock, { type: "statement" }>;

/** A large typographic statement, set on the editorial grid and left-aligned with the page. */
export function StatementBlock({ text, muted }: StatementBlockProps) {
  return (
    <Container width="chrome">
      <Reveal>
        <p className="max-w-[24ch] text-[length:var(--font-size-display)] font-light leading-[var(--leading-display)] tracking-[var(--tracking-display)]">
          <span>{text}</span>
          {muted && <span className="text-[color:var(--color-text-muted)]"> {muted}</span>}
        </p>
      </Reveal>
    </Container>
  );
}
