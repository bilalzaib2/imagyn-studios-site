import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudyBlock } from "@/types/content";

type MediaPairBlockProps = Extract<CaseStudyBlock, { type: "mediaPair" }>;

/** Asymmetric splits are what stop a pair reading as a two-column grid. */
const ratios = {
  "50-50": ["md:w-1/2", "md:w-1/2"],
  "60-40": ["md:w-[58%]", "md:w-[42%]"],
  "40-60": ["md:w-[42%]", "md:w-[58%]"],
} as const;

/** Two images side by side, stacking on mobile. */
const alignments = { start: "md:items-start", center: "md:items-center", end: "md:items-end" } as const;

export function MediaPairBlock({ ratio = "50-50", frame = "rounded", align, images }: MediaPairBlockProps) {
  const widths = ratios[ratio];

  return (
    <Container width="wide">
      <Reveal>
        <div className={`flex flex-col gap-4 md:flex-row md:gap-[var(--grid-gap)] ${align ? alignments[align] : ""}`}>
          {images.map((image, i) => {
            const contain = image.fit === "contain";
            return (
              <figure key={image.src} className={`m-0 ${widths[i]}`}>
                <div
                  className={`overflow-hidden ${frame === "square" ? "" : "rounded-[var(--radius-xl)]"} ${
                    contain ? "bg-[var(--color-bg-elevated)]" : ""
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 768px) 46vw, 100vw"
                    style={{ objectPosition: image.focal }}
                    className={`h-auto w-full ${contain ? "object-contain" : ""}`}
                  />
                </div>
                {image.caption && (
                  <figcaption className="mt-4 text-[length:var(--font-size-body)] leading-[var(--leading-body)] text-[color:var(--color-text-muted)]">
                    {image.caption}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      </Reveal>
    </Container>
  );
}
