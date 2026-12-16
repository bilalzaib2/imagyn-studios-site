import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { WorkGrid } from "@/components/modules/WorkGrid";
import { getSiteContent } from "@/lib/cms";
import { getDesignListings } from "@/lib/projects";

export async function generateMetadata(): Promise<Metadata> {
  const { work } = await getSiteContent();
  return pageMetadata(work.seo.title, work.seo.description, "/work");
}

export default async function WorkPage() {
  const { work } = await getSiteContent();
  const projects = await getDesignListings();

  return (
    <div className="bg-[var(--color-bg)] pb-[var(--space-section)] pt-32 sm:pt-40">
      <Container width="chrome">
        <div className="grid gap-x-[var(--grid-gap)] gap-y-6 md:grid-cols-12 md:items-end">
          <h1 className="text-[length:var(--font-size-hero)] font-light leading-[var(--leading-hero)] tracking-[var(--tracking-hero)] md:col-span-7">
            {work.heading}
          </h1>
          <p className="max-w-[var(--measure)] text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)] md:col-span-4 md:col-start-9">
            {work.intro}
          </p>
        </div>
        <div className="mt-12 md:mt-16">
          <WorkGrid projects={projects} allLabel={work.allFilterLabel} />
        </div>
        <p className="mt-[var(--space-section-sm)] text-[length:var(--font-size-body)] text-[color:var(--color-text-muted)]">
          {work.shopifyLead}{" "}
          <Link href="/shopify/work" className="tap text-white underline underline-offset-4 decoration-[var(--color-text-faint)] hover:decoration-white">
            {work.shopifyLinkLabel}
          </Link>
          .
        </p>
      </Container>
    </div>
  );
}
