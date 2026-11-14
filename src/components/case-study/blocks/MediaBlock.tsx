import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudyBlock } from "@/types/content";

type MediaBlockProps = Extract<CaseStudyBlock, { type: "media" }>;

/** Column spans on the 12-column editorial grid. Narrower than half would stop reading as a choice. */
const insetSpan = {
  half: "lg:col-span-6",
  "two-thirds": "lg:col-span-8",
  full: "lg:col-span-12",
} as const;

/** The facing column: whatever the image does not occupy, less one column of air. */
const facingSpan = {
  half: "lg:col-span-5",
  "two-thirds": "lg:col-span-3",
  full: "lg:col-span-12",
} as const;

/** Right-aligned insets start where their span ends at column 12. */
const rightStart = {
  half: "lg:col-start-7",
  "two-thirds": "lg:col-start-5",
  full: "",
} as const;

function Caption({ children, className = "" }: { children: string; className?: string }) {
  return (
    <figcaption
      className={`text-[length:var(--font-size-body)] leading-[var(--leading-body)] text-[color:var(--color-text-muted)] ${className}`}
    >
      {children}
    </figcaption>
  );
}

/**
 * A single image at one of four widths.
 *
 * `inset` is the one that needs care: an image at half width leaves half a
 * screen of background, which reads as a mistake unless something anchors
 * it. So an inset image's caption is set in the facing columns, aligned to
 * the foot of the frame — the open space becomes the composition (D-043).
 */
export function MediaBlock({ layout, align = "left", width = "full", frame = "rounded", image }: MediaBlockProps) {
  const contain = image.fit === "contain";

  const picture = (
    <div
      className={`overflow-hidden ${layout === "bleed" || frame === "square" ? "" : "rounded-[var(--radius-xl)]"} ${
        contain ? "bg-[var(--color-bg-elevated)]" : ""
      }`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={
          layout === "bleed"
            ? "100vw"
            : layout === "inset"
              ? "(min-width: 1024px) 50vw, 100vw"
              : layout === "stage"
                ? "(min-width: 768px) 90vw, 100vw"
                : layout === "wide"
                  ? "(min-width: 768px) 92vw, 100vw"
                  : "(min-width: 768px) 78rem, 100vw"
        }
        style={{ objectPosition: image.focal }}
        className={`h-auto w-full ${contain ? "object-contain" : ""}`}
      />
    </div>
  );

  if (layout === "bleed") {
    return (
      <Reveal>
        <figure className="m-0">
          {picture}
          {image.caption && (
            <Container width="wide">
              <Caption className="mt-4 max-w-[46ch]">{image.caption}</Caption>
            </Container>
          )}
        </figure>
      </Reveal>
    );
  }

  if (layout !== "inset") {
    return (
      <Container width={layout === "stage" ? "chrome" : layout === "wide" ? "wide" : "text"}>
        <Reveal>
          <figure className="m-0">
            {picture}
            {image.caption && <Caption className="mt-4 max-w-[46ch]">{image.caption}</Caption>}
          </figure>
        </Reveal>
      </Container>
    );
  }

  const imageFirst = align !== "right";
  const facing = image.caption ? (
    <div
      className={`${facingSpan[width]} flex items-end ${
        imageFirst ? "lg:col-start-auto" : "lg:col-start-1 lg:row-start-1"
      }`}
    >
      <Caption className="max-w-[34ch]">{image.caption}</Caption>
    </div>
  ) : null;

  return (
    <Container width="wide">
      <Reveal>
        <figure className="m-0 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
          <div className={`${insetSpan[width]} ${align === "right" ? rightStart[width] : ""}`}>
            {picture}
          </div>
          {facing}
        </figure>
      </Reveal>
    </Container>
  );
}
