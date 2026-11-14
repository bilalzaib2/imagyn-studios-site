"use client";

import { cn } from "@/lib/cn";

export interface WorkFilterOption {
  value: string;
  label: string;
  count: number;
}

interface WorkFilterProps {
  options: WorkFilterOption[];
  active: string;
  onChange: (value: string) => void;
}

/** A single row of text filters with live counts; the active one is outlined. */
export function WorkFilter({ options, active, onChange }: WorkFilterProps) {
  return (
    <div role="group" aria-label="Filter work" className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={active === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "rounded-[var(--radius-pill)] border px-5 py-2.5 text-[length:var(--font-size-small)] font-medium transition-colors duration-[var(--duration-fast)]",
            active === option.value
              ? "border-[var(--color-text)] text-[color:var(--color-text)]"
              : "border-[var(--color-line)] text-[color:var(--color-text-muted)] hover:border-white/30 hover:text-[color:var(--color-text)]",
          )}
        >
          {option.label} ({option.count})
        </button>
      ))}
    </div>
  );
}
