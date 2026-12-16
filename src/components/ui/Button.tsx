import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ButtonProps {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "dark" | "solid" | "text" | "inverse" | "icon";
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  type?: "button" | "submit";
  /** Required for `icon`, whose visible content is a glyph with no accessible name of its own. */
  "aria-label"?: string;
  "aria-controls"?: string;
  disabled?: boolean;
}

const pill =
  "h-[var(--pill-height)] rounded-[var(--radius-pill)] px-6 text-[length:var(--font-size-small)] font-medium md:h-[var(--pill-height-lg)] md:px-10 md:text-[length:var(--font-size-button-lg)]";

const variants = {
  primary: `${pill} bg-white text-black hover:bg-white/90`,
  secondary: `${pill} bg-[var(--color-bg-card)] text-white hover:bg-[var(--color-bg-elevated)]`,
  outline: `${pill} border-2 border-[var(--color-text)] text-[color:var(--color-text)] hover:bg-[var(--color-line)]`,
  ghost: "tap text-[length:var(--font-size-small)] text-white underline underline-offset-4 decoration-[var(--color-text-faint)] hover:decoration-white",
  dark: `${pill} bg-[var(--color-bg)] text-white hover:bg-[var(--color-bg-elevated)]`,
  solid: `${pill} bg-white text-black hover:bg-white/90`,
  text: "tap text-[length:var(--font-size-small)] text-white underline underline-offset-4 decoration-[var(--color-text-faint)] hover:decoration-white",
  inverse: `${pill} bg-white text-black hover:bg-white/90`,
  // Borderless chevron for a glyph-only control such as carousel prev/next.
  icon: "h-[var(--pill-height)] w-[var(--pill-height)] text-white transition-opacity hover:opacity-70 disabled:opacity-30 disabled:hover:opacity-30",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  style,
  onClick,
  type,
  disabled,
  "aria-label": ariaLabel,
  "aria-controls": ariaControls,
}: ButtonProps) {
  const cls = cn(
    "inline-flex items-center justify-center transition-all duration-[var(--duration-fast)]",
    variants[variant],
    className,
  );

  if (href) {
    return (
      // Every pill that leads to the contact page is a "Start a project" CTA for analytics.
      <Link href={href} className={cls} style={style} aria-label={ariaLabel} data-analytics={href === "/contact" ? "start_project" : undefined}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type ?? "button"}
      onClick={onClick}
      className={cls}
      style={style}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-controls={ariaControls}
    >
      {children}
    </button>
  );
}
