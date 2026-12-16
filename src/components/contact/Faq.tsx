"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import type { FaqItem } from "@/lib/studio-info";

/**
 * Accordion, one answer open at a time. Height animates through a
 * 0fr -> 1fr grid row, so there is no measuring and no layout jump; the
 * closed panel is `inert`, so its links are not focusable. Arrow keys, Home
 * and End move between questions (WAI-ARIA accordion pattern).
 */
export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = items.length - 1;
    const target =
      event.key === "ArrowDown" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowUp" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (target === null) return;
    event.preventDefault();
    triggers.current[target]?.focus();
  }

  return (
    <div className="border-b border-[var(--color-line)]">
      {items.map((item, index) => {
        const isOpen = open === index;
        const triggerId = `${baseId}-q${index}`;
        const panelId = `${baseId}-a${index}`;
        return (
          <div key={item.question} className="border-t border-[var(--color-line)]">
            <h3>
              <button
                ref={(node) => {
                  triggers.current[index] = node;
                }}
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left sm:py-7"
              >
                <span
                  className={cn(
                    "text-[length:var(--font-size-h4)] font-light leading-snug transition-colors duration-[var(--duration-fast)] sm:text-[length:var(--font-size-h3)] sm:leading-[var(--leading-h3)]",
                    isOpen ? "text-white" : "text-[color:var(--color-text-muted)] group-hover:text-white",
                  )}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative grid size-10 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,transform] duration-[var(--duration-base)] ease-[var(--ease-out)]",
                    isOpen ? "rotate-45 border-white bg-white text-black" : "border-[var(--color-line)] text-white group-hover:border-white/40",
                  )}
                >
                  <svg viewBox="0 0 12 12" className="size-3">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-[var(--duration-base)] ease-[var(--ease-out)]",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-7 pr-16 text-[length:var(--font-size-body-lg)] leading-relaxed text-[color:var(--color-text-muted)]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
