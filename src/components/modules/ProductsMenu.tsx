"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { ProductContent } from "@/types/site-content";

/**
 * The header's Products item. A disclosure rather than an ARIA menu: the
 * trigger is a button that opens a small panel of ordinary links, so Tab,
 * Enter/Space and Escape behave as expected. It opens on hover for pointer
 * users and closes on Escape, an outside click, or focus leaving it.
 */
export function ProductsMenu({ active, product }: { active: boolean; product: ProductContent }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    function onPointer(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="products-panel"
        aria-current={active ? "page" : undefined}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 text-[length:var(--font-size-nav)] font-normal text-[color:var(--color-text-muted)] transition-colors duration-[var(--duration-fast)] hover:text-white aria-[current=page]:text-white aria-expanded:text-white [[data-header-theme=light]_&]:text-[#5c5c5a] [[data-header-theme=light]_&]:hover:text-black [[data-header-theme=light]_&]:aria-[current=page]:text-black [[data-header-theme=light]_&]:aria-expanded:text-black"
      >
        Products
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={cn("transition-transform duration-[var(--duration-base)]", open && "rotate-180")}
        >
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* The wrapper's top padding bridges the gap so the pointer can travel from trigger to panel. */}
      <div
        id="products-panel"
        className={cn(
          "absolute right-0 top-full w-[26rem] pt-4 transition-[opacity,transform] duration-[var(--duration-base)] ease-[var(--ease-out)]",
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0",
        )}
        inert={!open}
      >
        <div className="rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-[var(--color-bg-elevated)] p-6 text-[color:var(--color-text)] shadow-[0_1.5rem_3rem_-1rem_rgba(0,0,0,0.6)]">
          <Link href={product.pageHref} onClick={() => setOpen(false)} className="group flex gap-5">
            <Image
              src={product.icon.src}
              alt=""
              width={product.icon.width}
              height={product.icon.height}
              className="size-14 shrink-0 rounded-[var(--radius-md)]"
            />
            <span className="block">
              <span className="block text-[length:var(--font-size-small)] text-[color:var(--color-text-faint)]">{product.menuOwnershipLabel}</span>
              <span className="mt-0.5 block text-[length:var(--font-size-h4)] font-light tracking-[var(--tracking-heading)] transition-opacity group-hover:opacity-70">
                {product.name}
              </span>
              <span className="mt-2 block text-[length:var(--font-size-small)] leading-relaxed text-[color:var(--color-text-muted)]">
                {product.navBrief}
              </span>
            </span>
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--color-line)] pt-5 text-[length:var(--font-size-small)]">
            <Link href={product.pageHref} onClick={() => setOpen(false)} className="font-medium text-white underline underline-offset-4 decoration-[var(--color-text-faint)] hover:decoration-white">
              {product.menuPageLabel}
            </Link>
            <a
              href={product.listingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[color:var(--color-text-muted)] transition-colors hover:text-white"
            >
              {product.listingLabel}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
