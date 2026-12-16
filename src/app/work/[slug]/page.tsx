import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/primitives/Container";
import { Breadcrumbs } from "@/components/modules/Breadcrumbs";
import { BlockRenderer } from "@/components/case-study/BlockRenderer";
import { CaseStudyIntro } from "@/components/case-study/CaseStudyIntro";
import { RelatedProjects } from "@/components/case-study/RelatedProjects";
import { getSiteContent } from "@/lib/cms";
import { getAllProjects, getNextProject, getProject, getRelatedProjects } from "@/lib/projects";
import { HeaderTheme } from "@/components/case-study/HeaderTheme";
import { caseStudyThemeStyle } from "@/lib/case-study-theme";
import { siteUrl } from "@/lib/site-config";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Only published projects get routes — drafts are absent, not 404-on-render. */
export async function generateStaticParams() {
  return (await getAllProjects()).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project | Imagyn Studios" };

  const title = project.seo?.title ?? project.title;
  const description = project.seo?.description ?? project.summary;
  const image = project.seo?.ogImage ?? project.hero?.src ?? project.cover?.src;

  return {
    title: `${title} | Imagyn Studios`,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${title} | Imagyn Studios`,
      description,
      url: `/work/${project.slug}`,
      type: "article",
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Imagyn Studios`,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const staged = project.flow === "stages";
  const { work, shopifyWork, product } = await getSiteContent();
  const workHome =
    project.pillar === "shopify-commerce"
      ? { label: shopifyWork.breadcrumbLabel, href: "/shopify/work", all: shopifyWork.breadcrumbLabel }
      : project.pillar === "ai-digital-products"
        ? { label: product.backLabel, href: "/services/ai-digital-products", all: product.backLabel }
        : { label: work.breadcrumbLabel, href: "/work", all: work.allWorkLabel };
  const next = await getNextProject(slug);
  const related = await getRelatedProjects(slug);

  /**
   * CreativeWork, built only from confirmed facts. A self-initiated concept
   * carries no client, sponsor or funder field — asserting one would imply
   * a commission that does not exist (D-033/D-037).
   */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${siteUrl}/work/${project.slug}`,
    creator: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "Imagyn Studios", url: siteUrl },
    // Sanity images are already absolute; local ones are site-relative.
    ...(project.hero ? { image: new URL(project.hero.src, siteUrl).href } : {}),
    ...(project.categories.length ? { keywords: project.categories.join(", ") } : {}),
    ...(project.disclaimer ? { disambiguatingDescription: project.disclaimer } : {}),
  };

  return (
    <div className="bg-[var(--color-bg)]" style={caseStudyThemeStyle(project.theme)}>
      {project.theme === "light" && <HeaderTheme theme="light" />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* A staged project shares the header's left edge from the first line down. */}
      <div
        style={
          staged
            ? ({ "--container-wide": "var(--container-chrome)", "--gutter": "var(--gutter-chrome)" } as CSSProperties)
            : undefined
        }
      >
        <div className={staged ? "pt-28 sm:pt-32" : "pt-32 sm:pt-40"}>
          <Container width="wide">
            <Breadcrumbs items={[{ label: workHome.label, href: workHome.href }, { label: project.title, href: `/work/${project.slug}` }]} />
          </Container>
        </div>

        <div
          className={
            staged
              ? "pb-12 pt-10 md:pb-16 md:pt-12"
              : "pb-[var(--space-section)] pt-[var(--space-section-sm)]"
          }
        >
          <CaseStudyIntro project={project} />
        </div>
      </div>

      {project.hero && project.heroLayout === "cinematic" ? (
        <div className="relative aspect-[3/2] w-full overflow-hidden md:aspect-[2/1]">
          <Image
            src={project.hero.src}
            alt={project.hero.alt}
            fill
            sizes="100vw"
            priority
            style={{ objectPosition: project.hero.focal ?? "50% 40%" }}
            className="object-cover"
          />
        </div>
      ) : project.hero && (
        <div className="overflow-hidden">
          <Image
            src={project.hero.src}
            alt={project.hero.alt}
            width={project.hero.width}
            height={project.hero.height}
            sizes="100vw"
            priority
            style={{ objectPosition: project.hero.focal }}
            className="h-auto w-full"
          />
        </div>
      )}

      {staged ? (
        <BlockRenderer blocks={project.blocks} flush />
      ) : (
        <div className="py-[var(--space-block)]">
          <BlockRenderer blocks={project.blocks} />
        </div>
      )}

      {staged && project.disclaimer && (
        <div className="pb-[var(--space-section-sm)] pt-[var(--space-section-sm)]">
          <Container width="chrome">
            <p className="max-w-[60ch] text-[length:var(--font-size-small)] leading-[var(--leading-body)] text-[color:var(--color-text-faint)]">
              {project.disclaimer}
            </p>
          </Container>
        </div>
      )}

      <RelatedProjects next={next} related={related} allHref={workHome.href} allLabel={workHome.all} heading={work.nextProjectHeading} />
    </div>
  );
}
