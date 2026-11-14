import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudyBlock } from "@/types/content";

type TextBlockProps = Extract<CaseStudyBlock, { type: "text" }>;

/** A short narrative passage between images. Set narrow, so it reads as an aside, not a wall. */
export function TextBlock({ heading, body }: TextBlockProps) {
  return (
    <Container width="wide">
      <Reveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
          {heading && (
            <h2 className="text-[length:var(--font-size-chapter)] font-light leading-[var(--leading-h3)] tracking-[var(--tracking-heading)] lg:col-span-4">
              {heading}
            </h2>
          )}
          <p
            className={`max-w-[56ch] text-[length:var(--font-size-body-lg)] leading-[var(--leading-body)] text-[color:var(--color-text-muted)] ${
              heading ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-8 lg:col-start-5"
            }`}
          >
            {body}
          </p>
        </div>
      </Reveal>
    </Container>
  );
}
