import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { homeReviews, reviewsProduct } from "@/lib/content";
import { siteUrl } from "@/lib/site-config";

const description =
  "Imagyn Reviews is Imagyn Studios' own Shopify app for collecting, moderating and responding to customer reviews, with AI summaries.";

export const metadata: Metadata = {
  title: "Imagyn Reviews | Imagyn Studios",
  description,
  alternates: { canonical: reviewsProduct.pageHref },
  openGraph: {
    title: "Imagyn Reviews | Imagyn Studios",
    description,
    url: reviewsProduct.pageHref,
    images: [{ url: "/reviews/dashboard.jpg" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: reviewsProduct.name,
  description,
  url: reviewsProduct.listingUrl,
  applicationCategory: "BusinessApplication",
  creator: { "@type": "Organization", name: "Imagyn Studios", url: siteUrl },
};

export default function ImagynReviewsPage() {
  return (
    <div className="bg-[var(--color-bg)] pb-[var(--space-section)] pt-32 sm:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Container width="chrome">
        <Link
          href="/services/ai-digital-products"
          className="inline-flex text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)] transition-colors hover:text-white"
        >
          AI &amp; Digital Products
        </Link>

        <div className="mt-8 grid items-end gap-x-[var(--grid-gap)] gap-y-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <Image
              src={reviewsProduct.icon.src}
              alt={reviewsProduct.icon.alt}
              width={reviewsProduct.icon.width}
              height={reviewsProduct.icon.height}
              priority
              className="size-16 rounded-[var(--radius-lg)] md:size-20"
            />
            <h1 className="mt-8 text-[length:var(--font-size-hero)] font-light leading-[var(--leading-hero)] tracking-[var(--tracking-hero)]">
              {reviewsProduct.name}
            </h1>
            <p className="mt-4 text-[length:var(--font-size-body-lg)] text-white">{reviewsProduct.tagline}</p>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="max-w-[var(--measure)] text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)]">
              {reviewsProduct.brief}
            </p>
            <p className="mt-4 text-[length:var(--font-size-small)] text-[color:var(--color-text-faint)]">
              An Imagyn product, not a client project
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href={reviewsProduct.listingUrl} variant="primary" className="whitespace-nowrap">
                {reviewsProduct.listingLabel}
              </Button>
            </div>
          </div>
        </div>

        <Reveal className="mt-12 md:mt-16">
          <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-line)]">
            <Image
              src="/reviews/dashboard.jpg"
              alt="Imagyn Reviews product dashboard"
              width={2000}
              height={1125}
              sizes="(min-width: 1920px) 1690px, 88vw"
              className="h-auto w-full"
            />
          </div>
        </Reveal>

        <section aria-labelledby="capabilities-heading" className="mt-[var(--space-section)]">
          <h2
            id="capabilities-heading"
            className="max-w-[20ch] text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)]"
          >
            What it does
          </h2>
          <ul className="mt-12 md:mt-16">
            {reviewsProduct.capabilities.map((item) => (
              <li
                key={item.title}
                className="grid gap-x-[var(--grid-gap)] gap-y-2 border-t border-[var(--color-line)] py-8 md:grid-cols-12 md:py-10"
              >
                <h3 className="text-[length:var(--font-size-h3)] font-light leading-[var(--leading-h3)] tracking-[var(--tracking-heading)] md:col-span-6">
                  {item.title}
                </h3>
                <p className="text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)] md:col-span-4 md:col-start-9">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="built-heading" className="mt-[var(--space-section)]">
          <div className="grid items-center gap-x-[var(--grid-gap)] gap-y-10 md:grid-cols-12">
            <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-line)] md:col-span-6">
              <Image
                src={homeReviews.image.src}
                alt={homeReviews.image.alt}
                width={homeReviews.image.width}
                height={homeReviews.image.height}
                sizes="(min-width: 1920px) 830px, (min-width: 768px) 44vw, 88vw"
                className="h-auto w-full"
              />
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <h2
                id="built-heading"
                className="text-[length:var(--font-size-h3)] font-light leading-[var(--leading-h3)] tracking-[var(--tracking-heading)]"
              >
                Designed and built by Imagyn
              </h2>
              <p className="mt-4 text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)]">
                Product design, AI integration and engineering, end to end, by the same studio that builds brands and
                storefronts.
              </p>
              <Link
                href="/services/ai-digital-products"
                className="mt-6 inline-flex text-[length:var(--font-size-body)] text-white underline underline-offset-4 decoration-[var(--color-text-faint)] hover:decoration-white"
              >
                AI &amp; Digital Products
              </Link>
            </div>
          </div>
        </section>

        <div className="mt-[var(--space-section)] flex flex-wrap items-center justify-between gap-6 border-t border-[var(--color-line)] pt-[var(--space-section-sm)]">
          <p className="max-w-[20ch] text-[length:var(--font-size-h3)] font-light leading-[var(--leading-h3)] tracking-[var(--tracking-heading)]">
            Try it on your store.
          </p>
          <Button href={reviewsProduct.listingUrl} variant="primary" className="whitespace-nowrap">
            {reviewsProduct.listingLabel}
          </Button>
        </div>
      </Container>
    </div>
  );
}
