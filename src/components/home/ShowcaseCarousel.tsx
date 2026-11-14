"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/ui/Button";
import type { ShowcaseCard } from "@/types/content";
import { useCarousel } from "@/lib/use-carousel";

interface ShowcaseCarouselProps {
  cards: ShowcaseCard[];
  /** Unique per instance: two carousels share this page. */
  id: string;
  label: string;
  /** Portrait suits brand artwork; landscape suits a desktop browser mockup. */
  frame: "portrait" | "landscape";
  action?: { href: string; label: string };
}

/**
 * The shared showcase carousel. Both homepage portfolio sections render
 * through it, so branding work and Shopify storefronts get identical
 * behaviour, framing, spacing, typography and motion — only the card
 * aspect and what sits inside the frame differ.
 *
 * Interaction is MarkaWorks-informed (prominent active card, neighbours
 * partially visible, prev/next) but built on native scrolling with CSS
 * scroll-snap, so trackpad, touch, keyboard and screen-reader behaviour
 * come from the browser. See `useCarousel`.
 */
export function ShowcaseCarousel({ cards, id, label, frame, action }: ShowcaseCarouselProps) {
  const { trackRef, active, scrollToIndex, next, prev, canPrev, canNext } = useCarousel(cards.length);
  const current = cards[active];

  const width =
    frame === "portrait"
      ? "w-[78vw] max-w-[26rem] sm:w-[52vw] md:w-[clamp(19rem,32vw,27rem)]"
      : "w-[86vw] max-w-[44rem] sm:w-[64vw] md:w-[clamp(26rem,44vw,38rem)]";

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={trackRef}
        id={id}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden pb-2 md:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: "var(--chrome-edge)" }}
      >
        {cards.map((card, i) => {
          const isActive = i === active;
          const external = card.external === true;
          return (
            <article
              key={card.key}
              data-card="true"
              className="shrink-0 snap-center"
              style={{ "--shift": 0 } as CSSProperties}
            >
              <Link
                href={card.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-current={isActive ? "true" : undefined}
                className={`group block outline-offset-8 ${width}`}
                onClick={() => {
                  if (!isActive) scrollToIndex(i);
                }}
              >
                <div
                  className={`relative overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-elevated)] transition-[opacity,transform] duration-[var(--duration-slow)] ease-[var(--ease-out)] motion-reduce:scale-100 motion-reduce:opacity-100 ${
                    frame === "portrait" ? "aspect-[4/5]" : "aspect-[16/10]"
                  } ${isActive ? "scale-100 opacity-100" : "scale-[0.94] opacity-50"}`}
                >
                  {card.presentation === "screen" ? (
                    /* Desktop browser composition: real chrome around a real capture of
                       the live shop. Dots stay monochrome, coloured traffic lights would
                       be both off-palette and the generic-device-template look to avoid. */
                    <div className="absolute inset-0 flex items-center justify-center p-[5%]">
                      <div className="w-full overflow-hidden rounded-[var(--radius-md)] shadow-[0_1.5rem_3rem_-1rem_rgba(0,0,0,0.6)] transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:scale-[1.02]">
                        <div className="flex items-center gap-2 bg-[var(--color-bg-light)] px-3 py-2">
                          <span aria-hidden="true" className="flex gap-1">
                            <span className="block size-[0.3125rem] rounded-[var(--radius-pill)] bg-[var(--color-ink-3)]" />
                            <span className="block size-[0.3125rem] rounded-[var(--radius-pill)] bg-[var(--color-ink-3)]" />
                            <span className="block size-[0.3125rem] rounded-[var(--radius-pill)] bg-[var(--color-ink-3)]" />
                          </span>
                          <span className="mx-auto max-w-[70%] truncate rounded-[var(--radius-pill)] bg-white px-3 py-[0.1875rem] text-[length:var(--font-size-micro)] text-[color:var(--color-text-muted-on-light)]">
                            {card.domain}
                          </span>
                        </div>
                        <Image
                          src={card.image.src}
                          alt={card.image.alt}
                          width={card.image.width}
                          height={card.image.height}
                          sizes="(min-width: 768px) 38rem, 86vw"
                          priority={i === 0}
                          className="h-auto w-full"
                        />
                      </div>
                    </div>
                  ) : (
                    /* Two nested transforms, one concern each: the wrapper carries the
                       rAF-driven parallax, the image carries the hover scale. --shift is
                       written by useCarousel and stays 0 under reduced motion. */
                    <div
                      className="absolute inset-0 will-change-transform"
                      style={{ transform: "translateX(calc(var(--shift, 0) * -2%))" }}
                    >
                      <Image
                        src={card.image.src}
                        alt={card.image.alt}
                        width={card.image.width}
                        height={card.image.height}
                        sizes="(min-width: 768px) 27rem, 78vw"
                        priority={i === 0}
                        style={{ objectPosition: card.image.focal }}
                        /* scale(1.06) leaves headroom for the parallax shift, so no edge is exposed. */
                        className="h-full w-full scale-[1.06] object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:scale-[1.09]"
                      />
                    </div>
                  )}
                </div>

                {/* Caption below the frame, never over the artwork (D-033). */}
                <div
                  className={`mt-5 flex items-center gap-4 transition-opacity duration-[var(--duration-slow)] ease-[var(--ease-out)] motion-reduce:opacity-100 ${
                    isActive ? "opacity-100" : "opacity-60"
                  }`}
                >
                  {card.logo && (
                    /* The brand's own mark, on white so it reads at its real colours. */
                    <span className="flex h-11 shrink-0 items-center rounded-[var(--radius-md)] bg-white px-4">
                      <Image
                        src={card.logo.src}
                        alt={card.logo.alt}
                        width={card.logo.width}
                        height={card.logo.height}
                        className="h-[1.125rem] w-auto max-w-[8rem] object-contain"
                      />
                    </span>
                  )}
                  <span className="min-w-0">
                    <h3 className="flex items-center gap-2 text-[length:var(--font-size-h4)] font-normal text-white">
                      <span className="truncate">{card.title}</span>
                      {external && (
                        <span
                          aria-hidden="true"
                          className="text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)] transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:translate-x-[2px]"
                        >
                          ↗
                        </span>
                      )}
                    </h3>
                    <p className="mt-0.5 truncate text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]">
                      {external ? card.domain : card.discipline}
                    </p>
                  </span>
                </div>
              </Link>
            </article>
          );
        })}
      </div>

      <Container width="chrome">
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 md:mt-12">
          <div className="flex items-center gap-4">
            <p className="text-[length:var(--font-size-small)] tabular-nums text-[color:var(--color-text-muted)]">
              {String(active + 1).padStart(2, "0")} / {String(cards.length).padStart(2, "0")}
            </p>
            <span aria-hidden="true" className="block h-px w-16 bg-[var(--color-line)]">
              <span
                className="block h-px bg-white transition-[width] duration-[var(--duration-slow)] ease-[var(--ease-out)]"
                style={{ width: `${((active + 1) / cards.length) * 100}%` }}
              />
            </span>
          </div>

          <div className="flex items-center gap-1">
            <Button variant="icon" onClick={prev} disabled={!canPrev} aria-label={`Previous: ${label}`} aria-controls={id}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Button>
            <Button variant="icon" onClick={next} disabled={!canNext} aria-label={`Next: ${label}`} aria-controls={id}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Button>
            {action && (
              <Button href={action.href} variant="outline" className="ml-2">
                {action.label}
              </Button>
            )}
          </div>
        </div>
      </Container>

      <p aria-live="polite" className="sr-only">
        {current ? `${current.title}, ${active + 1} of ${cards.length}` : ""}
      </p>
    </div>
  );
}
