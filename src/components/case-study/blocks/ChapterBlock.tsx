import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudyBlock } from "@/types/content";

type ChapterBlockProps = Extract<CaseStudyBlock, { type: "chapter" }>;

/**
 * A section marker between visual passages — the thing that turns a run of
 * images into a read.
 *
 * Deliberately thin: an index, a title, and at most one descriptive line.
 * These projects have no documented brief or strategy, so a chapter names
 * what the following artwork shows and stops there (CLAUDE.md §6).
 */
export function ChapterBlock({ index, title, note }: ChapterBlockProps) {
  return (
    <Container width="wide">
      <Reveal>
        <div className="grid grid-cols-1 gap-6 border-t border-[var(--color-line)] pt-8 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
          {index && (
            <p className="label lg:col-span-2 lg:pt-3">{index}</p>
          )}
          <h2
            className={`text-[length:var(--font-size-chapter)] font-light leading-[var(--leading-h3)] tracking-[var(--tracking-heading)] ${
              index ? "lg:col-span-5" : "lg:col-span-7"
            }`}
          >
            {title}
          </h2>
          {note && (
            <p className="max-w-[40ch] text-[length:var(--font-size-body-lg)] leading-[var(--leading-body)] text-[color:var(--color-text-muted)] lg:col-span-4 lg:col-start-9 lg:pt-2">
              {note}
            </p>
          )}
        </div>
      </Reveal>
    </Container>
  );
}
