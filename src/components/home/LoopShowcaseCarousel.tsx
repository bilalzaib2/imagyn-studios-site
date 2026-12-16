"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/ui/Button";
import type { ShowcaseCard } from "@/types/content";
import { LOOP_COPIES, useLoopCarousel } from "@/lib/use-loop-carousel";

interface LoopShowcaseCarouselProps {
  cards: ShowcaseCard[];
  id: string;
  label: string;
  action?: { href: string; label: string };
}

const MIDDLE = Math.floor(LOOP_COPIES / 2);

/**
 * The homepage branding carousel: the same frame, caption, spacing, motion
 * and controls as `ShowcaseCarousel`, but looping and auto-advancing. It is
 * a separate component so the Shopify storefront carousel keeps its
 * behaviour untouched. Cards render three times for the loop; the two extra
 * copies are `inert` and hidden from assistive technology, so the list is
 * announced and tabbed once.
 */
export function LoopShowcaseCarousel({ cards, id, label, action }: LoopShowcaseCarouselProps) {
  const { trackRef, active, next, prev, hold, release, interact } = useLoopCarousel(cards.length);
  const current = cards[active];

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={hold}
      onMouseLeave={release}
      onFocus={hold}
      onBlur={release}
      onTouchStart={interact}
      onTouchEnd={interact}
    >
      <div
        ref={trackRef}
        id={id}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden pb-2 md:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{
          paddingInline: "var(--chrome-edge)",
          scrollPaddingInlineStart: "var(--chrome-edge)",
          /* Cards leave at the chrome edge, the same line the first card rests on. */
          maskImage: "linear-gradient(to right, transparent var(--chrome-edge), #000 var(--chrome-edge))",
          WebkitMaskImage: "linear-gradient(to right, transparent var(--chrome-edge), #000 var(--chrome-edge))",
        }}
      >
        {Array.from({ length: LOOP_COPIES }, (_, copy) =>
          cards.map((card, i) => {
            const isActive = i === active;
            const original = copy === MIDDLE;
            return (
              <article
                key={`${copy}-${card.key}`}
                data-card="true"
                className="shrink-0 snap-start"
                style={{ "--shift": 0 } as CSSProperties}
                aria-hidden={original ? undefined : true}
                inert={!original}
              >
                <Link
                  href={card.href}
                  aria-current={isActive && original ? "true" : undefined}
                  className="group block w-[78vw] max-w-[26rem] outline-offset-8 sm:w-[52vw] md:w-[clamp(19rem,32vw,27rem)]"
                >
                  <div
                    className={`relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-elevated)] transition-[opacity,transform] duration-[var(--duration-slow)] ease-[var(--ease-out)] motion-reduce:scale-100 motion-reduce:opacity-100 ${
                      isActive ? "scale-100 opacity-100" : "scale-[0.94] opacity-50"
                    }`}
                  >
                    <div
                      className="absolute inset-0 will-change-transform"
                      style={{ transform: "translateX(calc(var(--shift, 0) * -2%))" }}
                    >
                      <Image
                        src={card.image.src}
                        alt={original ? card.image.alt : ""}
                        width={card.image.width}
                        height={card.image.height}
                        sizes="(min-width: 768px) 27rem, 78vw"
                        priority={original && i === 0}
                        style={{ objectPosition: card.image.focal }}
                        className="h-full w-full scale-[1.06] object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:scale-[1.09]"
                      />
                    </div>
                  </div>

                  <div
                    className={`mt-5 flex items-center gap-4 transition-opacity duration-[var(--duration-slow)] ease-[var(--ease-out)] motion-reduce:opacity-100 ${
                      isActive ? "opacity-100" : "opacity-60"
                    }`}
                  >
                    <span className="min-w-0">
                      <h3 className="text-[length:var(--font-size-h4)] font-normal text-white">
                        <span className="block truncate">{card.title}</span>
                      </h3>
                      <p className="mt-0.5 truncate text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]">
                        {card.discipline}
                      </p>
                    </span>
                  </div>
                </Link>
              </article>
            );
          }),
        )}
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
            <Button variant="icon" onClick={prev} aria-label={`Previous: ${label}`} aria-controls={id}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Button>
            <Button variant="icon" onClick={next} aria-label={`Next: ${label}`} aria-controls={id}>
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

      {/* Off: the carousel moves by itself, so it must not announce every change. */}
      <p aria-live="off" className="sr-only">
        {current ? `${current.title}, ${active + 1} of ${cards.length}` : ""}
      </p>
    </div>
  );
}
