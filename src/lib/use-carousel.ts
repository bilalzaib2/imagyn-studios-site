"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Horizontal showcase carousel built on native scrolling.
 *
 * The track is a real scroll container with CSS scroll-snap, so trackpad,
 * touch, keyboard and screen-reader behaviour all come from the browser —
 * CLAUDE.md §10 forbids hijacking native scrolling. This hook only adds the
 * things CSS can't express: which card is centred, programmatic prev/next,
 * mouse drag, and a parallax offset per card.
 *
 * Motion follows the house pattern in `use-scroll-progress.ts`: a single
 * rAF loop, coalesced and gated by an IntersectionObserver, writing a CSS
 * custom property. React never re-renders during scroll — only `active`
 * changes state, and only when a different card reaches the centre.
 *
 * Reduced motion is guarded in JS, not just CSS: the global
 * `prefers-reduced-motion` block in globals.css zeroes transitions but does
 * not stop a rAF loop or `scrollTo({ behavior: "smooth" })`.
 */
export function useCarousel(count: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  /** False when every card already fits, so there is nothing for prev/next to scroll. */
  const [overflowing, setOverflowing] = useState(false);
  /** True only while a mouse drag has passed the threshold, so a drag never triggers the card's link. */
  const draggedRef = useRef(false);
  const snapTimer = useRef(0);

  const cards = useCallback(() => {
    const track = trackRef.current;
    if (!track) return [] as HTMLElement[];
    return Array.from(track.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement && child.dataset.card === "true",
    );
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const items = cards();
      const target = items[Math.max(0, Math.min(index, items.length - 1))];
      if (!target) return;
      const left = target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      /*
       * Safari drops a smooth scrollTo when mandatory snapping is active, so
       * snapping is lifted for the move and restored once it has settled.
       */
      track.style.scrollSnapType = "none";
      track.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
      window.clearTimeout(snapTimer.current);
      snapTimer.current = window.setTimeout(() => {
        track.style.scrollSnapType = "";
      }, reduced ? 0 : 800);
    },
    [cards],
  );

  const next = useCallback(() => scrollToIndex(active + 1), [active, scrollToIndex]);
  const prev = useCallback(() => scrollToIndex(active - 1), [active, scrollToIndex]);

  /*
   * Active card + parallax, in one rAF loop.
   *
   * Active is the card nearest the track centre, with both ends clamped: at
   * scroll 0 the first card rests against the left gutter rather than centred
   * (so there is no dead space before it), and it must still read as active.
   * setState only fires when the index actually changes, so scrolling does
   * not re-render.
   */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let onscreen = false;
    let last = -1;

    const update = () => {
      frame = 0;
      const items = cards();
      if (items.length === 0) return;

      const centre = track.scrollLeft + track.clientWidth / 2;
      const maxScroll = track.scrollWidth - track.clientWidth;
      setOverflowing(maxScroll > 2);

      let nearest = 0;
      let best = Infinity;
      for (let i = 0; i < items.length; i += 1) {
        const item = items[i];
        if (!item) continue;
        const itemCentre = item.offsetLeft + item.offsetWidth / 2;
        const distance = Math.abs(itemCentre - centre);
        if (distance < best) {
          best = distance;
          nearest = i;
        }
        if (!reduced) {
          const span = track.clientWidth / 2 + item.offsetWidth / 2;
          const shift = span > 0 ? Math.max(-1, Math.min(1, (itemCentre - centre) / span)) : 0;
          item.style.setProperty("--shift", shift.toFixed(4));
        }
      }

      if (track.scrollLeft <= 2) nearest = 0;
      else if (maxScroll > 0 && track.scrollLeft >= maxScroll - 2) nearest = items.length - 1;

      if (nearest !== last) {
        last = nearest;
        setActive(nearest);
      }
    };

    const schedule = () => {
      if (onscreen && !frame) frame = requestAnimationFrame(update);
    };

    const gate = new IntersectionObserver(([entry]) => {
      onscreen = entry?.isIntersecting ?? false;
      schedule();
    });
    gate.observe(track);

    track.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();

    return () => {
      gate.disconnect();
      track.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [cards, count]);

  /* Drag to scroll, mouse only. Touch is left entirely to native scrolling. */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let startX = 0;
    let startLeft = 0;
    let pointer: number | null = null;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      pointer = event.pointerId;
      startX = event.clientX;
      startLeft = track.scrollLeft;
      draggedRef.current = false;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (pointer !== event.pointerId) return;
      const dx = event.clientX - startX;
      if (!draggedRef.current && Math.abs(dx) < 8) return;
      if (!draggedRef.current) {
        draggedRef.current = true;
        track.setPointerCapture(event.pointerId);
        track.style.cursor = "grabbing";
      }
      track.scrollLeft = startLeft - dx;
    };

    const endDrag = (event: PointerEvent) => {
      if (pointer !== event.pointerId) return;
      if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
      pointer = null;
      track.style.cursor = "";
      // Cleared after the click event has been through capture, so a drag never navigates.
      window.setTimeout(() => {
        draggedRef.current = false;
      }, 0);
    };

    /* Capture phase: swallow the click that ends a drag before the link sees it. */
    const onClickCapture = (event: MouseEvent) => {
      if (!draggedRef.current) return;
      event.preventDefault();
      event.stopPropagation();
    };

    track.addEventListener("pointerdown", onPointerDown);
    track.addEventListener("pointermove", onPointerMove);
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    track.addEventListener("click", onClickCapture, true);

    return () => {
      track.removeEventListener("pointerdown", onPointerDown);
      track.removeEventListener("pointermove", onPointerMove);
      track.removeEventListener("pointerup", endDrag);
      track.removeEventListener("pointercancel", endDrag);
      track.removeEventListener("click", onClickCapture, true);
    };
  }, []);

  return {
    trackRef,
    active,
    scrollToIndex,
    next,
    prev,
    canPrev: overflowing && active > 0,
    canNext: overflowing && active < count - 1,
  };
}
