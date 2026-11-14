import type { CSSProperties } from "react";
import type { CaseStudy } from "@/types/content";

/**
 * Colour tokens for a light case study. A page re-points the same tokens
 * every block already reads, so no component needs a light variant of its
 * own: the white page, near-black type and neutral dividers all come from
 * here, and a project's own colour arrives only through its stages.
 */
const light = {
  "--color-bg": "#ffffff",
  "--color-bg-elevated": "#f4f4f2",
  "--color-bg-card": "#eeeeec",
  "--color-text": "#0b0b0b",
  "--color-text-muted": "#5c5c5a",
  "--color-text-faint": "#8c8c89",
  "--color-line": "rgba(11, 11, 11, 0.14)",
} as CSSProperties;

export function caseStudyThemeStyle(theme: CaseStudy["theme"]): CSSProperties | undefined {
  return theme === "light" ? { ...light, background: "#ffffff", color: "#0b0b0b" } : undefined;
}
