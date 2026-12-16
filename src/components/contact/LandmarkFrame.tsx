import type { ReactNode } from "react";

/**
 * Shared frame for the studio landmark drawings, so both read as one family:
 * the same canvas, ground line, stroke weight and single accent colour.
 * Lines use the text colour, solid planes the card colour, details the
 * numeral green — all from the design tokens.
 */
export function LandmarkFrame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 320 340"
      className="h-full w-full"
      fill="none"
      stroke="var(--color-text)"
      strokeWidth={1.5}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {children}
      <path d="M16 326h288" />
      <path d="M48 332h224" opacity={0.35} />
    </svg>
  );
}
