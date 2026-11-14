"use client";

import { useState } from "react";
import { Container } from "@/components/primitives/Container";
import type { CaseStudy } from "@/types/content";

/**
 * The case-study opening.
 *
 * The title gets its own full-width row at the editorial scale, then the
 * summary and categories sit left with the "About the project" disclosure
 * facing them. The earlier version set the title inside a 7-of-12 column,
 * which left a tall empty wedge beneath it and made a 96px word read small
 * against a 1440 stage — the page's single worst proportion (D-043).
 *
 * The disclosure itself is adapted from Pentagram's project pages (the
 * owner's confirmed reference) and earns its place beyond style: these
 * projects have little documented narrative, and a panel that opens on
 * demand keeps the page image-led instead of leaving an essay-shaped hole
 * that invites invented copy.
 */
export function CaseStudyIntro({ project }: { project: CaseStudy }) {
  /*
   * Open by default, on every viewport. The narrative is then in the
   * server-rendered HTML for crawlers and for anyone without JS, and the
   * reader gets the project's context before the imagery. Collapsing it on
   * mobile was tried and dropped: it needed a setState-in-effect, which
   * cascades renders, and the stacked mobile order reads well as is.
   */
  const [open, setOpen] = useState(true);

  const hasPanel = Boolean(
    project.about?.length || project.details.length || project.disclaimer,
  );
  const staged = project.flow === "stages";

  const panel = hasPanel && (
    <div
      className={
        staged
          ? "lg:col-span-4 lg:col-start-9 lg:self-end"
          : "lg:col-span-5 lg:col-start-8"
      }
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="about-the-project"
        className="flex w-full items-center justify-between gap-4 border-t border-[var(--color-line)] py-4 text-left text-[length:var(--font-size-small)] font-medium text-[color:var(--color-text)]"
      >
        About the project
        <span
          aria-hidden="true"
          className="text-[color:var(--color-text-muted)]"
        >
          {open ? "×" : "+"}
        </span>
      </button>

      <div id="about-the-project" hidden={!open} className="pb-2">
        {project.about?.map((paragraph) => (
          <p
            key={paragraph.slice(0, 32)}
            className="mb-5 text-[length:var(--font-size-body-lg)] leading-[var(--leading-body)] text-[color:var(--color-text-muted)]"
          >
            {paragraph}
          </p>
        ))}

        {project.details.length > 0 && (
          <dl className="mt-10 flex flex-col">
            {project.details.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-6 border-t border-[var(--color-line)] py-3"
              >
                <dt className="shrink-0 text-[length:var(--font-size-small)] text-[color:var(--color-text-faint)]">
                  {item.label}
                </dt>
                <dd className="text-right text-[length:var(--font-size-small)] text-[color:var(--color-text)]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {project.websiteUrl && (
          <a
            href={project.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-2 text-[length:var(--font-size-small)] font-medium text-[color:var(--color-text)] underline decoration-[var(--color-text-faint)] underline-offset-4 hover:decoration-white"
          >
            Visit the live store
            <span
              aria-hidden="true"
              className="transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:translate-x-[2px]"
            >
              ↗
            </span>
          </a>
        )}

        {project.disclaimer && (
          <p className="mt-10 border-t border-[var(--color-line)] pt-4 text-[length:var(--font-size-small)] leading-[var(--leading-body)] text-[color:var(--color-text-faint)]">
            {project.disclaimer}
          </p>
        )}
      </div>
    </div>
  );

  return (
    <Container width="wide">
      <div
        className={
          staged
            ? "grid gap-y-12 lg:grid-cols-12 lg:gap-x-[var(--grid-gap)]"
            : undefined
        }
      >
        <div className={staged ? "lg:col-span-7" : undefined}>
          {project.kicker && (
            <p className="mb-6 text-[length:var(--font-size-lead)] font-light leading-[var(--leading-lead)] text-[color:var(--color-text-muted)]">
              {project.kicker}
            </p>
          )}
          <h1 className="text-[length:var(--font-size-case-title)] font-light leading-[0.92] tracking-[-0.03em]">
            {project.title}
          </h1>

          <div
            className={
              staged
                ? "mt-10 md:mt-12"
                : "mt-10 grid gap-y-12 md:mt-16 lg:grid-cols-12 lg:gap-x-[var(--grid-gap)]"
            }
          >
            <div className={staged ? undefined : "lg:col-span-6"}>
              <p className="max-w-[30ch] text-[length:var(--font-size-lead)] font-light leading-[var(--leading-lead)] tracking-[var(--tracking-heading)] text-[color:var(--color-text)]">
                {project.summary}
              </p>

              {project.categories.length > 0 && (
                <ul className="mt-10 flex flex-wrap gap-2">
                  {project.categories.map((category) => (
                    <li
                      key={category}
                      className="rounded-[var(--radius-pill)] border border-[var(--color-line)] px-4 py-1.5 text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]"
                    >
                      {category}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {!staged && panel}
          </div>
        </div>
        {staged && panel}
      </div>
    </Container>
  );
}
