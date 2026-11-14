import { cn } from "@/lib/cn";

/**
 * Clean, intentional temporary image placeholder — not abstract artwork,
 * not an empty dashed box. Reserved for the still-TBC portfolio project
 * slots (CLAUDE.md §6.2: no client imagery supplied yet, so no stand-in
 * stock photo either — that would misrepresent it as real client work).
 * Decorative, non-portfolio sections use licensed stock instead, per the
 * owner's 2026-11-10 brief §3 — see public/stock/SOURCES.md.
 */
export function ImagePlaceholder({ label, className }: { label?: string; className?: string }) {
  return (
    <div className={cn("relative flex h-full w-full items-center justify-center bg-[var(--color-paper-raised)]", className)}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-[color:var(--color-ink-faint)]">
        <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="8" cy="10" r="1.75" stroke="currentColor" strokeWidth="1.25" />
        <path d="M4 17l5-5 3 3 4-4.5 4 5" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      </svg>
      {label && (
        <span className="absolute bottom-4 left-4 right-4 text-[length:var(--font-size-micro)] text-[color:var(--color-ink-faint)]">
          {label}
        </span>
      )}
    </div>
  );
}
