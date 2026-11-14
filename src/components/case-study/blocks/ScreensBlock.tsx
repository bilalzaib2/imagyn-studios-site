import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudyBlock } from "@/types/content";

type ScreensBlockProps = Extract<CaseStudyBlock, { type: "screens" }>;

/**
 * Website work, shown in the same browser composition the approved
 * homepage showcase uses — monochrome chrome dots and an address pill
 * carrying the real domain — so commerce case studies read as native to
 * the site rather than as a second visual language.
 *
 * Captures are shown whole, at their true proportions. A desktop capture
 * is roughly 1.9:1; cropping it to a tall frame would throw away most of
 * the page and clip the shop's own navigation.
 */
export function ScreensBlock({ domain, images }: ScreensBlockProps) {
  return (
    <Container>
      <div className="flex flex-col gap-[var(--space-section-sm)]">
        {images.map((image, i) => (
          <Reveal key={image.src}>
            <figure className="m-0 overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-card)] p-[3%]">
              <div className="overflow-hidden rounded-[var(--radius-md)] shadow-[0_1.5rem_3rem_-1rem_rgba(0,0,0,0.6)]">
                <div className="flex items-center gap-2 bg-[var(--color-bg-light)] px-3 py-2">
                  <span aria-hidden="true" className="flex gap-1">
                    <span className="block size-[0.3125rem] rounded-[var(--radius-pill)] bg-[var(--color-ink-3)]" />
                    <span className="block size-[0.3125rem] rounded-[var(--radius-pill)] bg-[var(--color-ink-3)]" />
                    <span className="block size-[0.3125rem] rounded-[var(--radius-pill)] bg-[var(--color-ink-3)]" />
                  </span>
                  {domain && (
                    <span className="mx-auto max-w-[70%] truncate rounded-[var(--radius-pill)] bg-white px-3 py-[0.1875rem] text-[length:var(--font-size-micro)] text-[color:var(--color-text-muted-on-light)]">
                      {domain}
                    </span>
                  )}
                </div>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 768px) 78rem, 100vw"
                  priority={i === 0}
                  className="h-auto w-full"
                />
              </div>
              {image.caption && (
                <figcaption className="pt-4 text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
