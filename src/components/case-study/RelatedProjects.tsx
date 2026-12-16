import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/ui/Button";
import type { CaseStudy } from "@/types/content";

/**
 * Next project, then the rest of the related set.
 *
 * The first is given a full-width card so there is a clear single next
 * step, replacing the old template's "next two projects by array index"
 * — which could land you on a placeholder entry.
 */
interface RelatedProjectsProps {
  next?: CaseStudy;
  related: CaseStudy[];
  allHref?: string;
  allLabel?: string;
  heading?: string;
}

export function RelatedProjects({ next, related, allHref = "/work", allLabel = "All work", heading = "Next project" }: RelatedProjectsProps) {
  const rest = related.filter((p) => p.slug !== next?.slug);
  if (!next && rest.length === 0) return null;

  return (
    <section
      aria-labelledby="next-heading"
      className="border-t border-[var(--color-line)] py-[var(--space-section)]"
    >
      <Container width="wide">
        <div className="flex items-end justify-between gap-6">
          <h2
            id="next-heading"
            className="text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)]"
          >
            {heading}
          </h2>
          <Button href={allHref} variant="outline">
            {allLabel}
          </Button>
        </div>

        {next && (
          <Link href={`/work/${next.slug}`} className="group mt-12 block">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-elevated)]">
              {next.cover && (
                <Image
                  src={next.cover.src}
                  alt={next.cover.alt}
                  fill
                  sizes="(min-width: 768px) 78rem, 100vw"
                  style={{ objectPosition: next.cover.focal }}
                  className="object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:scale-[1.03]"
                />
              )}
            </div>
            <div className="mt-5 flex items-center justify-between gap-6">
              <div>
                <h3 className="text-[length:var(--font-size-h3)] font-light tracking-[var(--tracking-heading)] text-[color:var(--color-text)]">
                  {next.title}
                </h3>
                <p className="mt-1 text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]">
                  {next.categories[0] ?? next.summary}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="text-[color:var(--color-text-muted)] transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:translate-x-1"
              >
                →
              </span>
            </div>
          </Link>
        )}

        {rest.length > 0 && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {rest.map((item) => (
              <Link key={item.slug} href={`/work/${item.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-bg-elevated)]">
                  {item.cover && (
                    <Image
                      src={item.cover.src}
                      alt={item.cover.alt}
                      fill
                      sizes="(min-width: 640px) 39rem, 100vw"
                      style={{ objectPosition: item.cover.focal }}
                      className="object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <p className="mt-4 text-[length:var(--font-size-h4)] font-normal text-[color:var(--color-text)]">{item.title}</p>
                <p className="mt-1 text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]">
                  {item.categories[0] ?? item.summary}
                </p>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
