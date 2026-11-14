"use client";

import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/ui/Button";
import { homeReviews } from "@/lib/content";
import { useReveal } from "@/lib/use-reveal";

export function ReviewsFeature() {
  const ref = useReveal(0.1);

  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-[var(--color-bg-warm)] py-[var(--space-section)]"
    >
      <Container>
        <div
          ref={ref}
          className="grid items-center gap-y-12 opacity-0 translate-y-6 transition-all duration-700 ease-out [&.revealed]:opacity-100 [&.revealed]:translate-y-0 md:grid-cols-12 md:gap-x-[var(--grid-gap)]"
        >
          <div className="md:col-span-5">
            <h2
              id="reviews-heading"
              className="text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)]"
            >
              {homeReviews.heading}
            </h2>
            <p className="mt-6 max-w-[var(--measure)] text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)]">
              {homeReviews.body}
            </p>
            <Button href="/work/imagyn-reviews" variant="outline" className="mt-10">
              About the product
            </Button>
          </div>
          <div className="overflow-hidden rounded-[var(--radius-xl)] md:col-span-6 md:col-start-7">
            <Image
              src={homeReviews.image.src}
              alt={homeReviews.image.alt}
              width={homeReviews.image.width}
              height={homeReviews.image.height}
              sizes="(min-width: 768px) 56vw, 92vw"
              className="h-auto w-full"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
