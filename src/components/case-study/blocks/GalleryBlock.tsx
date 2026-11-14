import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudyBlock } from "@/types/content";

type GalleryBlockProps = Extract<CaseStudyBlock, { type: "gallery" }>;

const columns = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
} as const;

/** Clean side-by-side imagery with optional captions — the quiet pattern, for sets that read best evenly. */
export function GalleryBlock({ columns: cols = 2, images }: GalleryBlockProps) {
  return (
    <Container width="wide">
      <Reveal>
        <ul className={`grid list-none grid-cols-1 gap-x-[var(--grid-gap)] gap-y-10 p-0 ${columns[cols]}`}>
          {images.map((image) => (
            <li key={image.src}>
              <figure className="m-0">
                <div
                  className={`overflow-hidden rounded-[var(--radius-xl)] ${
                    image.fit === "contain" ? "bg-[var(--color-bg-elevated)]" : ""
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes={cols === 3 ? "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw" : "(min-width: 640px) 46vw, 100vw"}
                    style={{ objectPosition: image.focal }}
                    className={`h-auto w-full ${image.fit === "contain" ? "object-contain" : ""}`}
                  />
                </div>
                {image.caption && (
                  <figcaption className="mt-4 text-[length:var(--font-size-body)] leading-[var(--leading-body)] text-[color:var(--color-text-muted)]">
                    {image.caption}
                  </figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </Reveal>
    </Container>
  );
}
