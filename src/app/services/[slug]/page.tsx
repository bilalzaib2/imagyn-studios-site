import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/primitives/Container";
import { ProjectImage } from "@/components/modules/ProjectImage";
import { Button } from "@/components/ui/Button";
import { getSiteContent } from "@/lib/cms";
import { ReviewsProductFeature } from "@/components/modules/ReviewsProductFeature";
import { getProjectCards, getProjectsByPillar } from "@/lib/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const { pillars } = await getSiteContent();
  return pillars.map((pillar) => ({ slug: pillar.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { pillars } = await getSiteContent();
  const pillar = pillars.find((p) => p.slug === slug);
  if (!pillar) return { title: "Services | Imagyn Studios" };
  return pageMetadata(`${pillar.name} | Imagyn Studios`, pillar.description, `/services/${pillar.slug}`);
}

export default async function PillarPage({ params }: PageProps) {
  const { slug } = await params;
  const { pillars, product, services } = await getSiteContent();
  const pillar = pillars.find((p) => p.slug === slug);
  if (!pillar) notFound();

  const groups = pillar.serviceGroups;
  const projects = (await getProjectCards()).filter((p) => p.pillar === pillar.slug);
  // Storefront captures are wide pages; campaign artwork is not, and would be cropped to nothing in a screen frame.
  const storefronts = (await getProjectsByPillar("shopify-commerce")).filter(
    (p) => p.websiteUrl && p.cover && p.cover.width / p.cover.height > 1.5,
  );
  const detail = { highlight: pillar.highlight, process: pillar.process };
  // All three service pages share the wide chrome stage used by the header, Work and homepage; paragraphs keep their own measure.
  const width = "chrome";

  return (
    <div className="bg-[var(--color-bg)]">
      {/* Header */}
      <div className="pt-32 pb-16 sm:pt-40">
        <Container width={width}>
          <Link
            href="/services"
            className="tap mb-8 inline-flex items-center gap-2 text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)] transition-colors hover:text-white"
          >
            {services.backLabel}
          </Link>
          <h1 className="text-[length:var(--font-size-hero)] font-light leading-[var(--leading-hero)] tracking-[var(--tracking-hero)]">
            {pillar.shortName}
          </h1>
          <p className="mt-4 max-w-2xl text-[length:var(--font-size-body-lg)] leading-relaxed text-[color:var(--color-text-muted)]">
            {pillar.tagline} {pillar.description}
          </p>
        </Container>
      </div>

      {pillar.slug === "ai-digital-products" && <ReviewsProductFeature product={product} />}

      {/* Service groups */}
      <div
        className="bg-[var(--color-bg-teal)] py-[var(--space-section)]"
        style={{ borderRadius: "var(--radius-section) var(--radius-section) 0 0" }}
      >
        <Container width={width}>
          <div className="grid gap-12 sm:grid-cols-2">
            {groups.map((group) => (
              <div key={group.title}>
                <p className="label mb-4">{group.title}</p>
                <ul className="flex flex-col gap-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-b border-white/6 pb-3 text-[length:var(--font-size-body-lg)] text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* Highlight */}
      <div className="bg-[var(--color-bg-deep)] py-[var(--space-section)]">
        <Container width={width}>
          <div className="max-w-3xl">
            <h2 className="text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)]">
              {detail.highlight.title}
            </h2>
            <p className="mt-6 text-[length:var(--font-size-body-lg)] leading-relaxed text-[color:var(--color-text-muted)]">
              {detail.highlight.body}
            </p>
          </div>
        </Container>
      </div>

      {/* Process */}
      <div className="py-[var(--space-section)]">
        <Container width={width}>
          <p className="label mb-4">{services.processLabel}</p>
          <h2 className="text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)]">
            {services.processHeading}
          </h2>
          <ol className="mt-12 md:mt-16">
            {detail.process.map((step, i) => (
              <li
                key={step.title}
                className="grid gap-x-[var(--grid-gap)] gap-y-3 border-b border-white/70 py-8 md:grid-cols-12 md:py-12"
              >
                <span className="text-[length:var(--font-size-h4)] font-light leading-none text-[color:var(--color-numeral)] md:col-span-1 md:pt-[0.6em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)] md:col-span-6">
                  {step.title}
                </h3>
                <p className="max-w-[var(--measure)] text-[length:var(--font-size-body-lg)] leading-[var(--leading-body)] text-[color:var(--color-text-muted)] md:col-span-4 md:col-start-9 md:self-end">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </div>

      {/* Related work. Imagyn Reviews is our own product, shown above rather than as a project. */}
      {pillar.slug !== "ai-digital-products" && (
        <div className="py-[var(--space-section)]" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <Container width={width}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)]">
                {pillar.shortName} {services.relatedWorkSuffix}
              </h2>
              <Button href={pillar.slug === "shopify-commerce" ? "/shopify/work" : "/work"} variant="ghost">
                {pillar.slug === "shopify-commerce" ? services.seeAllShopifyLabel : services.seeAllWorkLabel}
              </Button>
            </div>
            {pillar.slug === "shopify-commerce" ? (
              <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {storefronts.slice(0, 4).map((project) => (
                  <Link key={project.slug} href="/shopify/work" className="group block">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-elevated)]">
                      <Image
                        src={project.cover!.src}
                        alt={project.cover!.alt}
                        fill
                        sizes="(min-width: 640px) 50vw, 100vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-4 font-medium">{project.title}</p>
                    <p className="mt-1 text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]">
                      {project.summary}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {projects.map((project) => (
                  <Link key={project.slug} href={`/work/${project.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-elevated)]">
                      <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                        <ProjectImage project={project} />
                      </div>
                    </div>
                    <p className="mt-4 font-medium">{project.title}</p>
                    <p className="mt-1 text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]">
                      {project.summary}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </Container>
        </div>
      )}

      {/* CTA */}
      <section
        className="bg-[var(--color-bg-light)] py-[var(--space-section)]"
        style={{ borderRadius: "var(--radius-section) var(--radius-section) 0 0" }}
      >
        <Container className="flex flex-col items-center text-center">
          <h2 className="max-w-[16ch] text-[length:var(--font-size-display)] font-light leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[color:var(--color-text-on-light)]">
            {services.pillarCtaTemplate.replace("{name}", pillar.shortName.toLowerCase())}
          </h2>
          <Button href={`/contact?pillar=${pillar.slug}`} variant="dark" className="mt-10">
            {services.pillarCtaButtonLabel}
          </Button>
        </Container>
      </section>
    </div>
  );
}
