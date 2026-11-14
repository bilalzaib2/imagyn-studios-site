import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudyBlock } from "@/types/content";

type FeatureBlockProps = Extract<CaseStudyBlock, { type: "feature" }>;

/**
 * One image set large against a short passage of text. The image takes
 * seven columns and the text sits in the facing four, aligned to the foot of
 * the frame so the open column reads as part of the composition.
 */
export function FeatureBlock({ side = "left", frame = "rounded", image, heading, body }: FeatureBlockProps) {
  const imageLeft = side === "left";

  return (
    <Container width="chrome">
      <Reveal>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-[var(--grid-gap)]">
          <div
            className={`overflow-hidden lg:col-span-7 ${frame === "square" ? "" : "rounded-[var(--radius-xl)]"} ${
              imageLeft ? "" : "lg:col-start-6 lg:row-start-1"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 58vw, 100vw"
              style={{ objectPosition: image.focal }}
              className="h-auto w-full"
            />
          </div>
          <div
            className={`flex flex-col justify-end lg:col-span-4 ${
              imageLeft ? "lg:col-start-9" : "lg:col-start-1 lg:row-start-1"
            }`}
          >
            {heading && (
              <h3 className="text-[length:var(--font-size-chapter)] font-light leading-[var(--leading-h3)] tracking-[var(--tracking-heading)]">
                {heading}
              </h3>
            )}
            <p
              className={`max-w-[36ch] text-[length:var(--font-size-body-lg)] leading-[var(--leading-body)] text-[color:var(--color-text-muted)] ${
                heading ? "mt-5" : ""
              }`}
            >
              {body}
            </p>
          </div>
        </div>
      </Reveal>
    </Container>
  );
}
