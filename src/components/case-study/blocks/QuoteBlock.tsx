import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudyBlock } from "@/types/content";

type QuoteBlockProps = Extract<CaseStudyBlock, { type: "quote" }>;

/**
 * A large pull-quote. Only real, sourced words belong here — a quote
 * written to fill a layout would be fabricated content (CLAUDE.md §6).
 */
export function QuoteBlock({ text, attribution }: QuoteBlockProps) {
  return (
    <Container>
      <Reveal>
        <figure className="m-0 max-w-[24ch]">
          <blockquote className="text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)] text-[color:var(--color-text)]">
            {text}
          </blockquote>
          {attribution && (
            <figcaption className="mt-6 text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]">
              {attribution}
            </figcaption>
          )}
        </figure>
      </Reveal>
    </Container>
  );
}
