"use client";

import { useEffect, type RefObject } from "react";

/**
 * Writes `--p` (0 to 1) onto the element (or onto `target`, under `property`)
 * as the element travels through the viewport:
 * 0 when its top reaches `start` (a fraction of viewport height from the top),
 * 1 when its bottom reaches `end`. Components turn `--p` into motion in CSS,
 * so there's one passive scroll listener per section and no re-renders.
 * Reduced motion pins `--p` at 1 (the finished state).
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  {
    start = 0.85,
    end = 1,
    target,
    property = "--p",
  }: { start?: number; end?: number; target?: RefObject<HTMLElement | null>; property?: string } = {},
) {
  useEffect(() => {
    const node = ref.current;
    const out = target?.current ?? node;
    if (!node || !out) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      out.style.setProperty(property, "1");
      return;
    }

    let frame = 0;
    let active = false;

    function update() {
      frame = 0;
      if (!node || !out) return;
      const vh = window.innerHeight;
      const rect = node.getBoundingClientRect();
      const range = rect.height + vh * (start - end);
      const p = range > 0 ? (vh * start - rect.top) / range : 1;
      out.style.setProperty(property, Math.min(1, Math.max(0, p)).toFixed(4));
    }

    function onScroll() {
      if (active && !frame) frame = requestAnimationFrame(update);
    }

    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      update();
    });
    observer.observe(node);
    update();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, start, end, target, property]);
}
