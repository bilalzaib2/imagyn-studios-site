import type { CSSProperties } from "react";
import { BlockRenderer } from "@/components/case-study/BlockRenderer";
import type { CaseStudyBlock } from "@/types/content";

type StageBlockProps = Extract<CaseStudyBlock, { type: "stage" }>;

/**
 * Text tones for each ink. A stage re-points the same colour tokens every
 * other block already reads, so no block needs to know what surface it is
 * on: switching a band to a light ground is a single `ink` value.
 */
const inks = {
  light: {},
  dark: {
    "--color-text": "#0c1a14",
    "--color-text-muted": "#43594d",
    "--color-text-faint": "#6b8174",
    "--color-line": "rgba(12, 26, 20, 0.16)",
    "--color-bg-elevated": "rgba(12, 26, 20, 0.05)",
  },
} as const;

/**
 * A full-bleed band that lets a case study leave the site's dark surface.
 * It supplies its own vertical rhythm; its children keep the normal block
 * spacing between them.
 */
const padding = {
  default: "py-[var(--space-block)]",
  tight: "py-[var(--space-section-sm)]",
  none: "",
} as const;

export function StageBlock({ background, ink, spacing = "default", blocks }: StageBlockProps) {
  return (
    <section
      className={padding[spacing]}
      style={
        {
          background,
          color: "var(--color-text)",
          // Blocks in a stage share the header's edge instead of the 96rem column.
          "--container-wide": "var(--container-chrome)",
          "--gutter": "var(--gutter-chrome)",
          ...inks[ink],
        } as CSSProperties
      }
    >
      <BlockRenderer blocks={blocks} tight={spacing === "tight"} />
    </section>
  );
}
