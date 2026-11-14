import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudyBlock } from "@/types/content";

type BentoBlockProps = Extract<CaseStudyBlock, { type: "bento" }>;

/** Cells on the 4-column desktop grid. Mixed proportions are the point — a uniform bento is just a grid. */
const spans = {
  "1x1": "sm:col-span-1 sm:row-span-1",
  "2x1": "sm:col-span-2 sm:row-span-1",
  "1x2": "sm:col-span-1 sm:row-span-2",
  "2x2": "sm:col-span-2 sm:row-span-2",
} as const;

/**
 * An art-directed grid for mockup sets: items crop to fill their cell, so
 * proportions stay under the composition's control rather than the source
 * files'. Framing honours each image's focal point, never cropping through
 * a brand mark (D-033).
 */
export function BentoBlock({ items }: BentoBlockProps) {
  return (
    <Container width="wide">
      <Reveal>
        <ul className="grid auto-rows-[minmax(0,14rem)] list-none grid-cols-1 gap-[var(--grid-gap)] p-0 sm:auto-rows-[minmax(0,16rem)] sm:grid-cols-4 lg:auto-rows-[minmax(0,19rem)]">
          {items.map(({ image, span = "1x1" }) => (
            <li key={image.src} className={`relative overflow-hidden rounded-[var(--radius-xl)] ${spans[span]}`}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                style={{ objectPosition: image.focal }}
                className={image.fit === "contain" ? "object-contain" : "object-cover"}
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </Container>
  );
}
