import { Fragment } from "react";
import { Container } from "@/components/primitives/Container";
import type { LegalPageContent } from "@/types/legal";

const EMAIL = /([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

/** Email addresses in policy text become mailto links; nothing else is interpreted. */
function Linked({ text }: { text: string }) {
  return (
    <>
      {text.split(EMAIL).map((part, i) =>
        i % 2 === 1 ? (
          <a
            key={i}
            href={`mailto:${part}`}
            className="tap text-white underline underline-offset-4 decoration-[var(--color-text-faint)] hover:decoration-white"
          >
            {part}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** "2026-11-15" as "15 November 2026", in UTC so the date never shifts with the reader's timezone. */
function formatDate(iso: string) {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}

/**
 * The shared editorial layout for every policy page: a title block, the
 * last-updated date, then one row per section with the heading on the left
 * and the text in a readable measure on the right. It is the site's own
 * row pattern (rules, light headings, muted text), not a new design.
 */
export function LegalPageView({ page }: { page: LegalPageContent }) {
  return (
    <div className="bg-[var(--color-bg)] pb-[var(--space-section)] pt-32 sm:pt-40">
      <Container width="chrome">
        <div className="grid gap-x-[var(--grid-gap)] gap-y-6 md:grid-cols-12 md:items-end">
          <h1 className="text-[length:var(--font-size-hero)] font-light leading-[var(--leading-hero)] tracking-[var(--tracking-hero)] md:col-span-8">
            {page.title}
          </h1>
          <div className="md:col-span-4">
            <p className="text-[length:var(--font-size-body-lg)] text-[color:var(--color-text-muted)]">{page.summary}</p>
            <p className="mt-4 text-[length:var(--font-size-small)] text-[color:var(--color-text-faint)]">
              Last updated <time dateTime={page.lastUpdated}>{formatDate(page.lastUpdated)}</time>
            </p>
          </div>
        </div>

        {page.showDraftNotice && page.draftNotice && (
          <p
            role="note"
            className="mt-10 max-w-[var(--measure)] rounded-[var(--radius-lg)] border border-[var(--color-line)] px-5 py-4 text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)] md:mt-14"
          >
            {page.draftNotice}
          </p>
        )}

        <div className="mt-12 md:mt-16">
          {page.sections.map((section) => (
            <section
              key={section.heading}
              className="grid gap-x-[var(--grid-gap)] gap-y-4 border-t border-[var(--color-line)] py-8 md:grid-cols-12 md:py-12"
            >
              <h2 className="text-[length:var(--font-size-h3)] font-light leading-[var(--leading-h3)] tracking-[var(--tracking-heading)] md:col-span-4">
                {section.heading}
              </h2>
              <div className="flex max-w-[var(--measure)] flex-col gap-4 text-[length:var(--font-size-body-lg)] leading-[var(--leading-body)] text-[color:var(--color-text-muted)] md:col-span-7 md:col-start-6 xl:max-w-[52ch]">
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>
                    <Linked text={paragraph} />
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="flex list-disc flex-col gap-3 pl-6 marker:text-[color:var(--color-text-faint)]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>
                        <Linked text={bullet} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
