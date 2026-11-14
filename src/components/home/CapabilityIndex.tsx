"use client";

import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { cn } from "@/lib/cn";
import { capabilityIndex, pillars } from "@/lib/content";
import { useReveal } from "@/lib/use-reveal";

export function CapabilityIndex() {
  const ref = useReveal(0.08);

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="bg-[var(--color-bg-deep)] py-[var(--space-section)]"
      style={{ borderRadius: "var(--radius-section) var(--radius-section) 0 0" }}
    >
      <Container width="chrome">
        <div
          ref={ref}
          className="opacity-0 translate-y-6 transition-all duration-700 ease-out [&.revealed]:opacity-100 [&.revealed]:translate-y-0"
        >
          <h2
            id="capabilities-heading"
            className="max-w-[20ch] text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)]"
          >
            Three pillars, one studio
          </h2>
        </div>

        <ul className="mt-14 md:mt-20">
          {capabilityIndex.map((row, i) => {
            const pillar = pillars.find((p) => p.slug === row.pillar);
            if (!pillar) return null;
            const lead = i === 0;
            return (
              <li
                key={row.pillar}
                className={cn(
                  "grid gap-y-8 border-b border-white/70 md:grid-cols-12 md:gap-x-[var(--grid-gap)]",
                  lead ? "py-14 md:py-24" : "py-12 md:py-16",
                )}
              >
                <span className="text-[length:var(--font-size-h4)] font-light leading-none text-[color:var(--color-numeral)] md:col-span-1 md:pt-[0.6em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  className={cn(
                    "font-light tracking-[var(--tracking-h2)] md:col-span-6",
                    lead
                      ? "max-w-[10ch] text-[length:var(--font-size-hero)] leading-[var(--leading-hero)]"
                      : "max-w-[14ch] text-[length:var(--font-size-h2)] leading-[var(--leading-h2)]",
                  )}
                >
                  {pillar.name}
                </h3>

                <div className="md:col-span-4 md:col-start-9 md:self-end">
                  <p
                    className={cn(
                      "max-w-[var(--measure)] leading-[var(--leading-body)]",
                      lead
                        ? "text-[length:var(--font-size-body-lg)] text-white"
                        : "text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)]",
                    )}
                  >
                    {pillar.tagline}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-[length:var(--font-size-body)] text-[color:var(--color-text-faint)]">
                    {row.services.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${pillar.slug}`}
                    className="mt-8 inline-flex text-[length:var(--font-size-body)] font-medium text-white"
                  >
                    Explore {pillar.name}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
