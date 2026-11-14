import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { CaseStudyBlock } from "@/types/content";

type PaletteBlockProps = Extract<CaseStudyBlock, { type: "palette" }>;

/**
 * Colour swatches. Only ever rendered from values a brandbook actually
 * documents — a sampled or inferred palette would present a specification
 * that was never written (CLAUDE.md §6).
 */
export function PaletteBlock({ note, frame = "rounded", width = "text", swatches }: PaletteBlockProps) {
  const square = frame === "square";
  return (
    <Container width={width}>
      <Reveal>
        <div className="grid gap-4 sm:grid-cols-3 md:gap-[var(--grid-gap)]">
          {swatches.map((swatch) => (
            <div key={swatch.hex}>
              {/* Rounding sits on the swatch itself: an overflow-hidden wrapper
                  would clip the labels below it at their first and last glyph. */}
              <div
                className={`w-full border border-[var(--color-line)] ${square ? "aspect-[3/2]" : "aspect-[4/3] rounded-[var(--radius-xl)]"}`}
                style={{ backgroundColor: swatch.hex }}
              />
              <div className="flex items-baseline justify-between gap-4 pt-4">
                <p className="text-[length:var(--font-size-small)] text-[color:var(--color-text)]">{swatch.name}</p>
                <p className="text-[length:var(--font-size-small)] tabular-nums text-[color:var(--color-text-muted)]">
                  {swatch.hex.toUpperCase()}
                </p>
              </div>
            </div>
          ))}
        </div>
        {note && (
          <p className="mt-6 text-[length:var(--font-size-small)] text-[color:var(--color-text-faint)]">{note}</p>
        )}
      </Reveal>
    </Container>
  );
}
