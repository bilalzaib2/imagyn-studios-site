"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { Container } from "@/components/primitives/Container";
import { WordReveal } from "@/components/motion/WordReveal";
import { useScrollProgress } from "@/lib/use-scroll-progress";
import { cn } from "@/lib/cn";
import { homeStatement, statementArtefacts } from "@/lib/content";

/* Per-artefact placement: width share of the row (capped by viewport height,
   so the pinned frame still fits on short laptop screens), vertical offset,
   and the point in the section's scroll progress where each one arrives. */
const placement = [
  { box: "w-[88%] md:w-[min(30%,42svh)] md:mt-0", tSm: 0, tMd: 0.36 },
  { box: "ml-auto w-[56%] md:ml-0 md:w-[min(17%,22svh)] md:mt-16", tSm: 0.12, tMd: 0.5 },
  { box: "w-[64%] md:w-[min(21%,30svh)] md:-mt-6", tSm: 0.24, tMd: 0.64 },
];

/**
 * Spec §6 row 2, after Incroy's "What in the world wide web…" section: a
 * centred statement that reveals word by word, then real project imagery
 * arriving around it. Pinned for a short stretch from 768px up; a plain
 * stacked flow on phones. Scrolling is never hijacked, only observed.
 */
export function ScrollStatement() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, { start: 0.6, end: 1 });

  return (
    <section ref={ref} aria-label="Point of view" className="relative md:h-[220vh]">
      <div className="py-[var(--space-section-sm)] md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:py-0 md:pt-[var(--header-height)]">
        <Container>
          <WordReveal
            as="h2"
            text={homeStatement.line}
            className="mx-auto max-w-[16ch] text-center text-[length:var(--font-size-statement)] md:text-[length:min(var(--font-size-statement),8.5svh)] leading-[var(--leading-statement)] tracking-[var(--tracking-display)]"
          />
          <ul className="mt-16 flex flex-col gap-10 md:mt-20 md:flex-row md:items-start md:justify-between md:gap-0">
            {statementArtefacts.map((item, i) => (
              <li
                key={item.image.src}
                className={cn("artefact", placement[i].box)}
                style={{ "--t-sm": placement[i].tSm, "--t-md": placement[i].tMd } as CSSProperties}
              >
                <div className="overflow-hidden rounded-[var(--radius-media)] bg-[var(--color-paper-2)]">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    sizes="(min-width: 768px) 30vw, 88vw"
                    className="h-auto w-full"
                  />
                </div>
                <p className="mt-3 text-[length:var(--font-size-small)] text-[color:var(--color-ink-2)]">{item.project}</p>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
