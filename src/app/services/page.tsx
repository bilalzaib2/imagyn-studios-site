import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { getSiteContent } from "@/lib/cms";
import { Button } from "@/components/ui/Button";

export async function generateMetadata(): Promise<Metadata> {
  const { services } = await getSiteContent();
  return pageMetadata(services.seo.title, services.seo.description, "/services");
}

export default async function ServicesPage() {
  const { services, pillars } = await getSiteContent();
  return (
    <div className="bg-[var(--color-bg)]">
      {/* Header */}
      <div className="pt-32 pb-16 sm:pt-40">
        <Container width="chrome">
          <h1 className="text-[length:var(--font-size-hero)] font-light leading-[var(--leading-hero)] tracking-[var(--tracking-hero)]">
            {services.heading}
          </h1>
          <p className="mt-4 max-w-xl text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)]">
            {services.intro}
          </p>
        </Container>
      </div>

      {/* Pillar rows */}
      {pillars.map((pillar, i) => {
        const groups = pillar.serviceGroups;
        const bgClass = i === 0 ? "bg-[var(--color-bg-teal)]" : i === 1 ? "bg-[var(--color-bg-deep)]" : "bg-[var(--color-bg-warm)]";
        return (
          <section
            key={pillar.slug}
            className={`${bgClass} py-[var(--space-section)]`}
            style={i === 0 ? { borderRadius: "var(--radius-section) var(--radius-section) 0 0" } : undefined}
          >
            <Container width="chrome">
              <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
                <div>
                  <p className="mb-2 text-[length:var(--font-size-h4)] font-light text-[color:var(--color-numeral)]">0{i + 1}</p>
                  <h2 className="text-[length:var(--font-size-display)] font-light leading-[var(--leading-display)] tracking-[var(--tracking-display)]">
                    {pillar.name}
                  </h2>
                  <p className="mt-4 text-[length:var(--font-size-body-lg)] leading-relaxed text-[color:var(--color-text-muted)]">
                    {pillar.tagline} {pillar.description}
                  </p>
                  <Link
                    href={`/services/${pillar.slug}`}
                    className="tap mt-6 inline-flex items-center gap-2 text-[length:var(--font-size-small)] font-medium text-white transition-opacity hover:opacity-70"
                  >
                    {services.learnMoreLabel}
                  </Link>
                  {pillar.slug === "shopify-commerce" && (
                    <Link
                      href="/shopify/work"
                      className="tap ml-6 mt-6 inline-flex items-center gap-2 text-[length:var(--font-size-small)] font-medium text-white transition-opacity hover:opacity-70"
                    >
                      {services.shopifyWorkLinkLabel}
                    </Link>
                  )}
                </div>
                <div className="grid gap-8 sm:grid-cols-2">
                  {groups.map((group) => (
                    <div key={group.title}>
                      <p className="mb-4 text-[length:var(--font-size-body)] font-medium text-[color:var(--color-text-muted)]">
                        {group.title}
                      </p>
                      <ul className="flex flex-col gap-3">
                        {group.items.map((item) => (
                          <li key={item} className="text-[length:var(--font-size-body-lg)] text-white">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      {/* CTA */}
      <section
        className="bg-[var(--color-bg-light)] py-[var(--space-section)]"
        style={{ borderRadius: "var(--radius-section) var(--radius-section) 0 0" }}
      >
        <Container className="flex flex-col items-center text-center">
          <h2 className="max-w-[16ch] text-[length:var(--font-size-display)] font-light leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[color:var(--color-text-on-light)]">
            {services.ctaHeading}
          </h2>
          <p className="mt-6 max-w-md text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted-on-light)]">
            {services.ctaBody}
          </p>
          <Button href="/contact" variant="dark" className="mt-10">
            {services.ctaButtonLabel}
          </Button>
        </Container>
      </section>
    </div>
  );
}
