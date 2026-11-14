import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { WorkGrid } from "@/components/modules/WorkGrid";
import { getDesignListings } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work | Imagyn Studios",
  description: "Brand identity, logo design, guidelines, packaging and art direction from Imagyn Studios.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const projects = getDesignListings();

  return (
    <div className="bg-[var(--color-bg)] pb-[var(--space-section)] pt-32 sm:pt-40">
      <Container width="chrome">
        <div className="grid gap-x-[var(--grid-gap)] gap-y-6 md:grid-cols-12 md:items-end">
          <h1 className="text-[length:var(--font-size-hero)] font-light leading-[var(--leading-hero)] tracking-[var(--tracking-hero)] md:col-span-7">
            Work
          </h1>
          <p className="max-w-[var(--measure)] text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)] md:col-span-4 md:col-start-9">
            Brand identity, logo design, guidelines, packaging and art direction.
          </p>
        </div>
        <div className="mt-12 md:mt-16">
          <WorkGrid projects={projects} />
        </div>
        <p className="mt-[var(--space-section-sm)] text-[length:var(--font-size-body)] text-[color:var(--color-text-muted)]">
          Looking for storefronts?{" "}
          <Link href="/shopify/work" className="text-white underline underline-offset-4 decoration-[var(--color-text-faint)] hover:decoration-white">
            See our Shopify work
          </Link>
          .
        </p>
      </Container>
    </div>
  );
}
