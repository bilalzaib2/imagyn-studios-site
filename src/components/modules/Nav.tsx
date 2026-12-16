"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { Container } from "@/components/primitives/Container";
import { Logo } from "@/components/modules/Logo";
import { ProductsMenu } from "@/components/modules/ProductsMenu";
import { cn } from "@/lib/cn";
import { localSiteContent } from "@/lib/page-copy";
import type { LinkItem, ProductContent } from "@/types/site-content";

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

interface NavProps {
  nav?: LinkItem[];
  ctaLabel?: string;
  product?: ProductContent;
}

/**
 * Every prop falls back to the local content, so a header can never crash
 * on missing data (a stale dev bundle, a partial CMS response).
 */
export function Nav({
  nav: primaryNav = localSiteContent.site.nav,
  ctaLabel = localSiteContent.site.headerCtaLabel,
  product: reviewsProduct = localSiteContent.product,
}: NavProps) {
  const menuNav: LinkItem[] = [{ label: "Home", href: "/" }, ...primaryNav, { label: "Contact", href: "/contact" }];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = [
        triggerRef.current,
        ...panelRef.current.querySelectorAll<HTMLElement>("a, button"),
      ].filter((el): el is HTMLElement => el !== null);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[var(--z-header)] transition-all duration-[var(--duration-base)]",
        scrolled
          ? "border-b border-[var(--color-line)] bg-[var(--color-bg)]/90 backdrop-blur-md [[data-header-theme=light]_&]:border-black/10 [[data-header-theme=light]_&]:bg-white/90"
          : "bg-transparent",
      )}
    >
      <Container width="chrome" className="flex h-[var(--header-height)] items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Imagyn Studios, home">
          <Logo className="h-6 sm:h-7 lg:h-10 xl:h-11 [[data-header-theme=light]_&]:hidden" variant="white" />
          <Logo className="hidden h-6 sm:h-7 lg:h-10 xl:h-11 [[data-header-theme=light]_&]:block" variant="black" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex xl:gap-12" aria-label="Primary">
          {primaryNav.map((item) => (
            <Fragment key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                className="text-[length:var(--font-size-nav)] font-normal text-[color:var(--color-text-muted)] transition-colors duration-[var(--duration-fast)] hover:text-white aria-[current=page]:text-white [[data-header-theme=light]_&]:text-[#5c5c5a] [[data-header-theme=light]_&]:hover:text-black [[data-header-theme=light]_&]:aria-[current=page]:text-black"
              >
                {item.label}
              </Link>
              {item.href === "/services" && <ProductsMenu active={pathname.startsWith("/products")} product={reviewsProduct} />}
            </Fragment>
          ))}
          <Link
            href="/contact"
            data-analytics="start_project"
            className="ml-2 inline-flex h-[3.25rem] items-center rounded-[var(--radius-pill)] bg-white px-7 xl:ml-4 text-[length:var(--font-size-nav)] font-medium text-black transition-opacity duration-[var(--duration-fast)] hover:opacity-90 [[data-header-theme=light]_&]:bg-black [[data-header-theme=light]_&]:text-white"
          >
            {ctaLabel}
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="relative z-[var(--z-menu)] flex size-10 flex-col items-center justify-center gap-[5px] lg:hidden"
        >
          <span
            className={cn(
              "h-px w-5 transition-all duration-[var(--duration-base)]",
              open ? "translate-y-[3px] rotate-45 bg-white" : "bg-white [[data-header-theme=light]_&]:bg-black",
            )}
          />
          <span
            className={cn(
              "h-px w-5 transition-all duration-[var(--duration-base)]",
              open ? "-translate-y-[3px] -rotate-45 bg-white" : "bg-white [[data-header-theme=light]_&]:bg-black",
            )}
          />
        </button>
      </Container>

      {/* Mobile scrim */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 bg-[var(--color-scrim)] transition-opacity duration-[var(--duration-base)] lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={cn(
          "fixed inset-0 z-[calc(var(--z-menu)-1)] flex flex-col justify-center bg-[var(--color-bg)] px-[var(--gutter)] transition-opacity duration-[var(--duration-base)] lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <nav aria-label="Menu" className="flex flex-col gap-1">
          {menuNav.map((item, i) => {
            const current = isCurrent(pathname, item.href);
            return (
              <Fragment key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "block py-2 text-[length:clamp(2rem,1.5rem+2.13vw,2.5rem)] font-light tracking-[var(--tracking-heading)] transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]",
                  current
                    ? "text-white"
                    : "text-[color:var(--color-text-muted)] hover:text-white",
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                )}
                style={{ transitionDelay: open ? `${100 + i * 50}ms` : "0ms" } as CSSProperties}
              >
                {item.label}
              </Link>
              {item.href === "/services" && (
                <Link
                  href={reviewsProduct.pageHref}
                  onClick={() => setOpen(false)}
                  aria-current={pathname.startsWith("/products") ? "page" : undefined}
                  className={cn(
                    "block py-2 transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]",
                    open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                  )}
                  style={{ transitionDelay: open ? `${100 + (i + 0.5) * 50}ms` : "0ms" } as CSSProperties}
                >
                  <span className="block text-[length:clamp(2rem,1.5rem+2.13vw,2.5rem)] font-light tracking-[var(--tracking-heading)] text-[color:var(--color-text-muted)]">
                    Products
                  </span>
                  <span className="mt-1 block text-[length:var(--font-size-small)] text-[color:var(--color-text-faint)]">
                    {reviewsProduct.name}, {reviewsProduct.menuOwnershipLabel.charAt(0).toLowerCase() + reviewsProduct.menuOwnershipLabel.slice(1)}
                  </span>
                </Link>
              )}
              </Fragment>
            );
          })}
        </nav>
        <div
          className={cn(
            "mt-10 transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]",
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
          style={{ transitionDelay: open ? `${100 + menuNav.length * 50}ms` : "0ms" } as CSSProperties}
        >
          <Link
            href="/contact"
            data-analytics="start_project"
            onClick={() => setOpen(false)}
            className="inline-flex h-[var(--pill-height)] items-center rounded-[var(--radius-pill)] bg-white px-6 text-[length:var(--font-size-body)] font-medium text-black"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </header>
  );
}
