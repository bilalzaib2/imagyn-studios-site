import type { ReactNode } from "react";
import { Container } from "@/components/primitives/Container";
import { CaliforniaTower } from "@/components/contact/CaliforniaTower";
import { ClockTower } from "@/components/contact/ClockTower";
import { studios, studiosCopy, type StudioLocation } from "@/lib/studio-info";

const art: Record<StudioLocation["id"], ReactNode> = {
  faisalabad: <ClockTower />,
  "san-diego": <CaliforniaTower />,
};

/** The two studio locations, each led by its landmark drawing. */
export function Studios() {
  return (
    <section aria-labelledby="studios-heading" className="pb-[var(--space-section)]">
      <Container>
        <div className="rounded-[var(--radius-section)] bg-[var(--color-bg-elevated)] p-6 sm:p-10 lg:p-14">
          <h2
            id="studios-heading"
            className="text-[length:var(--font-size-h2)] font-light leading-[var(--leading-h2)] tracking-[var(--tracking-h2)]"
          >
            {studiosCopy.heading}
          </h2>
          <p className="mt-4 max-w-xl text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)]">{studiosCopy.intro}</p>

          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8">
            {studios.map((studio) => (
              <li key={studio.id}>
                <article className="group flex h-full flex-col rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-[var(--color-bg)] p-6 transition-[border-color] duration-[var(--duration-base)] ease-[var(--ease-out)] hover:border-white/20 sm:p-8">
                  <div className="aspect-[16/11] w-full transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:-translate-y-1 motion-reduce:transform-none">
                    {art[studio.id]}
                  </div>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <h3 className="text-[length:var(--font-size-h3)] font-light leading-[var(--leading-h3)] tracking-[var(--tracking-heading)]">
                      {studio.city}
                    </h3>
                    <span className="rounded-[var(--radius-pill)] border border-[var(--color-line)] px-3 py-1 text-[length:var(--font-size-micro)] uppercase tracking-[var(--tracking-label)] text-[color:var(--color-numeral)]">
                      {studio.kind}
                    </span>
                  </div>
                  <address className="mt-4 not-italic text-[length:var(--font-size-body)] leading-relaxed text-[color:var(--color-text-muted)]">
                    {studio.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                    {studio.phone && (
                      <a href={studio.phone.href} className="tap mt-3 inline-block text-white underline-offset-4 hover:underline">
                        {studio.phone.display}
                      </a>
                    )}
                  </address>
                  <a
                    href={studio.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap mt-auto inline-flex w-fit items-center gap-2 pt-6 text-[length:var(--font-size-small)] text-white underline decoration-[var(--color-text-faint)] underline-offset-4 transition-colors duration-[var(--duration-fast)] hover:decoration-white"
                  >
                    View on map<span className="sr-only"> (opens in a new tab)</span>
                    <span aria-hidden="true" className="transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </a>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
