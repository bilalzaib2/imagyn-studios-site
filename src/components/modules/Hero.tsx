import Image from "next/image";
import { Container } from "@/components/primitives/Container";

/**
 * Full-bleed photographic hero with the wordmark layered over it — matches
 * REF-007's hero composition (confirmed first-hand): full-height background,
 * oversized wordmark overlaid, statement positioned lower in the frame,
 * simple text-link CTA, scroll indicator. The background is the owner's own
 * real supplied brand photography (Group Three / G3IT signage, 2026-11-09)
 * — not stock, not invented (CLAUDE.md §6).
 *
 * Weight: Oscar's own type system measures at Medium (500) across every
 * size, hero wordmark included — size drives the hierarchy, not weight
 * (confirmed via computed styles, 2026-11-09).
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[92svh] flex-col justify-between overflow-hidden bg-[var(--color-ink)] pb-10 pt-24 text-[color:var(--color-paper)] sm:pt-28"
    >
      <Image
        src="/work/g3it/signage.jpg"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/55" aria-hidden="true" />

      <p
        aria-hidden="true"
        className="animate-hero-rise relative select-none whitespace-nowrap pl-[var(--gutter)]"
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: 500,
          fontSize: "clamp(5rem, 2.2rem + 16vw, 17rem)",
          lineHeight: 0.86,
          letterSpacing: "var(--tracking-display)",
          ["--hero-rise-delay" as string]: "80ms",
        }}
      >
        Imagyn
      </p>

      <div className="relative">
        <Container className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-lg">
            <h1
              id="hero-heading"
              className="animate-hero-rise text-[length:var(--font-size-h2)] font-medium leading-[1.1] tracking-tight"
              style={{ ["--hero-rise-delay" as string]: "220ms" }}
            >
              Building sharp brands, commerce and products, from Pakistan, for the world.
            </h1>
          </div>
          <div
            className="animate-hero-rise flex shrink-0 items-center gap-8"
            style={{ ["--hero-rise-delay" as string]: "320ms" }}
          >
            <a
              href="/contact"
              className="border-b border-[var(--color-paper)] pb-1 text-[length:var(--font-size-body-lg)] font-medium transition-colors hover:border-[var(--color-accent)] hover:text-[color:var(--color-accent)]"
            >
              Let&rsquo;s work together
            </a>
          </div>
        </Container>

        <div className="mt-10 flex justify-end pr-[var(--gutter)] sm:mt-14" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[color:var(--color-paper)]/70">
            <path d="M12 4v15M12 19l-6-6M12 19l6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
