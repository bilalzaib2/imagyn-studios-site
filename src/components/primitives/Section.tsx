import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionProps {
  children: ReactNode;
  className?: string;
  /** Tighter vertical rhythm for secondary sections. */
  compact?: boolean;
  id?: string;
  "aria-labelledby"?: string;
}

/** One vertical rhythm for every homepage section — never a one-off padding value. */
export function Section({ children, className, compact, id, ...rest }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(className)}
      style={{
        paddingBlock: compact ? "var(--space-section-sm)" : "var(--space-section)",
      }}
      {...rest}
    >
      {children}
    </section>
  );
}
