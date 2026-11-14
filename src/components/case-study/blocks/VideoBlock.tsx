import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudyBlock } from "@/types/content";

type VideoBlockProps = Extract<CaseStudyBlock, { type: "video" }>;

/**
 * Optional video. Muted, inline and controllable, with a required poster
 * so it never renders as an empty frame. No autoplay: CLAUDE.md §10 wants
 * video held back on reduced-motion and data-saver, and `controls` with a
 * poster is the version that is correct for everyone.
 */
export function VideoBlock({ src, poster, caption }: VideoBlockProps) {
  return (
    <Container>
      <Reveal>
        <figure className="m-0">
          <div className="relative overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-elevated)]">
            <Image
              src={poster.src}
              alt=""
              width={poster.width}
              height={poster.height}
              aria-hidden="true"
              className="pointer-events-none invisible h-auto w-full"
            />
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={src}
              poster={poster.src}
              controls
              muted
              playsInline
              preload="none"
              aria-label={poster.alt}
            />
          </div>
          {caption && (
            <figcaption className="mt-3 text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]">
              {caption}
            </figcaption>
          )}
        </figure>
      </Reveal>
    </Container>
  );
}
