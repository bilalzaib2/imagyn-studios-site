import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import type { ProductContent } from "@/types/site-content";

/**
 * Imagyn Reviews on the AI & Digital Products service page: the studio's
 * own product, not a client project. Copy is the brief already approved in
 * `content.ts`; there are no install counts, ratings or customer claims
 * because none are confirmed (CLAUDE.md §6). Links go only to the public
 * Shopify App Store listing and the existing project page.
 */
export function ReviewsProductFeature({ product: reviewsProduct }: { product: ProductContent }) {
  return (
    <section aria-labelledby="reviews-product-heading" className="pb-[var(--space-section)]">
      <Container width="chrome">
        <Reveal>
          <div className="grid items-end gap-x-[var(--grid-gap)] gap-y-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <Image
                src={reviewsProduct.icon.src}
                alt={reviewsProduct.icon.alt}
                width={reviewsProduct.icon.width}
                height={reviewsProduct.icon.height}
                className="size-16 rounded-[var(--radius-lg)] md:size-20"
              />
              <h2
                id="reviews-product-heading"
                className="mt-8 text-[length:var(--font-size-display)] font-light leading-[var(--leading-display)] tracking-[var(--tracking-display)]"
              >
                {reviewsProduct.name}
              </h2>
              <p className="mt-4 text-[length:var(--font-size-body-lg)] text-white">{reviewsProduct.ownershipLine}</p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <p className="max-w-[var(--measure)] text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)]">
                {reviewsProduct.brief}
              </p>
              <p className="mt-4 text-[length:var(--font-size-small)] text-[color:var(--color-text-faint)]">
                {reviewsProduct.disciplines}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-12 md:mt-16">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href={reviewsProduct.listingUrl} variant="primary" className="whitespace-nowrap">
              {reviewsProduct.listingLabel}
            </Button>
            <Link
              href={reviewsProduct.pageHref}
              className="tap text-[length:var(--font-size-body)] text-white underline underline-offset-4 decoration-[var(--color-text-faint)] hover:decoration-white"
            >
              Product page
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
