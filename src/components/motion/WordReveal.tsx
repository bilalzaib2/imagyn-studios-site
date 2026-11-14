"use client";

import { useRef, type CSSProperties, type ElementType } from "react";
import { cn } from "@/lib/cn";
import { useScrollProgress } from "@/lib/use-scroll-progress";

interface WordRevealProps {
  text: string;
  as?: ElementType;
  className?: string;
  /** Viewport fractions passed to useScrollProgress: reveal starts when the top passes `start`, completes when the bottom passes `end`. */
  start?: number;
  end?: number;
}

/**
 * Word-by-word opacity reveal tied to scroll position (spec §8, Incroy's
 * scroll statements). Words carry their index; the opacity maths lives in
 * globals.css. `*phrase*` renders in the accent face. Screen readers get the
 * whole sentence once (visually hidden) rather than word fragments.
 */
export function WordReveal({ text, as: Tag = "p", className, start = 0.9, end = 0.55 }: WordRevealProps) {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, { start, end });

  const words: { word: string; accent: boolean }[] = [];
  text.split(/(\*[^*]+\*)/).forEach((part) => {
    const accent = part.startsWith("*") && part.endsWith("*");
    const clean = accent ? part.slice(1, -1) : part;
    clean
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => words.push({ word, accent }));
  });

  return (
    <Tag
      ref={ref}
      className={cn("word-reveal", className)}
      style={{ "--n": words.length } as CSSProperties}
    >
      <span className="sr-only">{text.replaceAll("*", "")}</span>
      {words.map(({ word, accent }, i) => (
        <span key={i} aria-hidden="true">
          <span className={cn("word", accent && "accent")} style={{ "--i": i } as CSSProperties}>
            {word}
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
