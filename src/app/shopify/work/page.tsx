import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/motion/Reveal";
import { BrowserFrame } from "@/components/modules/BrowserFrame";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { getSiteContent } from "@/lib/cms";
import { getProjectsByPillar } from "@/lib/projects";

export async function generateMetadata(): Promise<Metadata> {
  const { shopifyWork } = await getSiteContent();
  return pageMetadata(shopifyWork.seo.title, shopifyWork.seo.description, "/shopify/work");
}

/** A desktop storefront capture is roughly 1.9:1; anything much taller is campaign artwork, not a site. */
const isScreenshot = (width: number, height: number) => width / height > 1.5;

export default async function ShopifyWorkPage() {
  const { shopifyWork: copy } = await getSiteContent();
  const projects = await getProjectsByPillar("shopify-commerce");
  const stores = projects.filter((p) => p.cover && p.websiteUrl && isScreenshot(p.cover.width, p.cover.height));
  const others = projects.filter((p) => !stores.includes(p));

  return (
    <div className="bg-[var(--color-bg)] pb-[var(--space-section)] pt-32 sm:pt-40">
      <Container width="chrome">
        <Link
          href="/services/shopify-commerce"
          className="tap inline-flex text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)] transition-colors hover:text-white"
        >
          {copy.backLabel}
        </Link>
        <div className="mt-6 grid gap-x-[var(--grid-gap)] gap-y-6 md:grid-cols-12 md:items-end">
          <h1 className="text-[length:var(--font-size-hero)] font-light leading-[var(--leading-hero)] tracking-[var(--tracking-hero)] md:col-span-7">
            {copy.heading}
          </h1>
          <p className="max-w-[var(--measure)] text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)] md:col-span-4 md:col-start-9">
            {copy.intro}
          </p>
        </div>

        <ul className="mt-16 md:mt-24">
          {stores.map((project, i) => {
            const cover = project.cover!;
            const url = project.websiteUrl!;
            const domain = new URL(url).host;
            const flip = i % 2 === 1;
            return (
              <li key={project.slug} className="border-t border-[var(--color-line)] py-[var(--space-section-sm)]">
                <Reveal>
                  <article className="grid items-end gap-x-[var(--grid-gap)] gap-y-8 md:grid-cols-12">
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title}, open ${domain}`}
                      className={cn("group block md:col-span-8", flip && "md:col-start-5 md:order-2")}
                    >
                      <BrowserFrame image={cover} domain={domain} sizes="(min-width: 1920px) 1100px, (min-width: 768px) 59vw, 92vw" priority={i === 0} />
                    </a>
                    <div className={cn("md:col-span-4", flip && "md:col-start-1 md:row-start-1")}>
                      <h2 className="text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)]">
                        {project.title}
                      </h2>
                      <p className="mt-4 max-w-[var(--measure)] text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)]">
                        {project.summary}
                      </p>
                      <p className="mt-4 text-[length:var(--font-size-small)] text-[color:var(--color-text-faint)]">
                        {project.categories.join(", ")}
                      </p>
                      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[length:var(--font-size-body)]">
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tap font-medium text-white underline underline-offset-4 decoration-[var(--color-text-faint)] hover:decoration-white"
                        >
                          {copy.visitLabel} {domain}
                        </a>
                        <Link
                          href={`/work/${project.slug}`}
                          className="tap text-[color:var(--color-text-muted)] transition-colors hover:text-white"
                        >
                          {copy.projectPageLabel}
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        {others.length > 0 && (
          <div className="border-t border-[var(--color-line)] pt-[var(--space-section-sm)]">
            <p className="text-[length:var(--font-size-small)] text-[color:var(--color-text-faint)]">{copy.alsoLabel}</p>
            <ul className="mt-4 grid gap-x-[var(--grid-gap)] gap-y-6 md:grid-cols-2">
              {others.map((project) => (
                <li key={project.slug}>
                  <Link href={`/work/${project.slug}`} className="group block">
                    <h2 className="text-[length:var(--font-size-h3)] font-light tracking-[var(--tracking-heading)] transition-opacity group-hover:opacity-70">
                      {project.title}
                    </h2>
                    <p className="mt-2 max-w-[var(--measure)] text-[length:var(--font-size-body)] text-[color:var(--color-text-muted)]">
                      {project.summary}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-[var(--space-section)] flex flex-wrap items-center justify-between gap-6 border-t border-[var(--color-line)] pt-[var(--space-section-sm)]">
          <p className="max-w-[20ch] text-[length:var(--font-size-h3)] font-light leading-[var(--leading-h3)] tracking-[var(--tracking-heading)]">
            {copy.ctaHeading}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="/contact?pillar=shopify-commerce" variant="primary">
              {copy.ctaPrimaryLabel}
            </Button>
            <Button href="/services/shopify-commerce" variant="outline">
              {copy.ctaSecondaryLabel}
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
