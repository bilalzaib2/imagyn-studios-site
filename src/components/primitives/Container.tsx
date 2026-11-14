import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  /**
   * "text" (default) is the master 78rem measure used across the whole
   * site. "wide" is the editorial stage for case-study artwork only —
   * prose and media want different widths, and forcing artwork into the
   * reading measure is what made the case studies read as a narrow
   * gallery strip at desktop (D-043). "chrome" is the global header and
   * homepage hero stage only.
   */
  width?: "text" | "wide" | "chrome";
}

/** Centred, padded column — the one horizontal rhythm used everywhere (docs/07 spacingGuidance). */
export function Container({ children, className, width = "text" }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-[var(--gutter)]", className)}
      style={{
        maxWidth: `var(--container-${width === "text" ? "max" : width})`,
        ...(width === "chrome" && { paddingInline: "var(--gutter-chrome)" }),
      }}
    >
      {children}
    </div>
  );
}
