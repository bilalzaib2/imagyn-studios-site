import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import type { PillarDetail } from "@/types/content";

interface PillarHighlightProps {
  highlight: PillarDetail["highlight"];
  /** Distinct per-pillar presentation — type-sample (Branding & Design), spec (Shopify & Commerce), product (AI & Digital Products). */
  variant: "type-sample" | "spec" | "product";
  specItems?: string[];
}

export function PillarHighlight({ highlight, variant, specItems }: PillarHighlightProps) {
  return (
    <Section compact className="border-t border-[var(--color-border)]">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <h2 className="max-w-md text-[length:var(--font-size-h2)] font-medium leading-[1.05] tracking-tight">
              {highlight.title}
            </h2>
            <p className="mt-4 max-w-md text-[length:var(--font-size-body-lg)] text-[color:var(--color-ink-muted)]">
              {highlight.body}
            </p>
          </div>

          {variant === "type-sample" && (
            <div
              className="flex aspect-[4/3] items-center justify-center border border-[var(--color-border)] bg-[var(--color-paper-raised)]"
              aria-hidden="true"
            >
              <span className="text-[12rem] font-medium leading-none text-[color:var(--color-ink)]">
                Aa
              </span>
            </div>
          )}

          {variant === "spec" && specItems && (
            <dl className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {specItems.map((item) => (
                <div key={item} className="flex items-center justify-between py-4">
                  <dt className="text-[length:var(--font-size-small)] text-[color:var(--color-ink-muted)]">{item}</dt>
                  <dd className="text-[length:var(--font-size-small)] text-[color:var(--color-ink-faint)]">
                    Included
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {variant === "product" && (
            <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-paper-raised)]">
              <Image
                src="/reviews/dashboard.jpg"
                alt="Imagyn Reviews, product dashboard"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
