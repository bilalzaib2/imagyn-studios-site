"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** The list is rendered three times; the user rests in the middle copy and is silently moved back into it. */
export const LOOP_COPIES = 3;

const SETTLE_MS = 160;
/** Autoplay holds off this long after any interaction, so it never fights a click or a swipe. */
const QUIET_MS = 2500;

/**
 * Infinite, auto-advancing carousel on native scroll-snap.
 *
 * Same principle as `useCarousel` (the browser owns scrolling, so touch
 * swipe, trackpad and keyboard all work), with three additions:
 *
 *  - Looping: the cards are rendered three times. Whenever scrolling settles
 *    outside the middle copy, scrollLeft is moved by exactly one copy's
 *    width. Both positions show identical pixels, so there is no visible
 *    jump. Snap is lifted for that one move and restored.
 *  - Autoplay: advances one card per interval. It stops while the pointer is
 *    over the carousel, while focus is inside it, while it is off screen or
 *    the tab is hidden, and shortly after any interaction. Under
 *    `prefers-reduced-motion` it never starts.
 *  - The anchor is the track's left padding (the page's chrome edge), so the
 *    active card rests on the same line as the headings above it.
 *
 * React state changes only when the active project changes.
 */
export function useLoopCarousel(count: number, intervalMs = 4500) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  /** Index in the tripled list. */
  const absRef = useRef(count);
  const holdRef = useRef(0);
  const lastInteractionRef = useRef(0);
  const draggedRef = useRef(false);
  const snapTimerRef = useRef(0);

  const items = useCallback(() => {
    const track = trackRef.current;
    if (!track) return [] as HTMLElement[];
    return Array.from(track.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement && child.dataset.card === "true",
    );
  }, []);

  /** The scrollLeft that rests `el` on the anchor line. */
  const leftOf = useCallback((track: HTMLElement, el: HTMLElement) => {
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    return track.scrollLeft + el.getBoundingClientRect().left - track.getBoundingClientRect().left - pad;
  }, []);

  const scrollToAbs = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const list = items();
      const target = list[Math.max(0, Math.min(index, list.length - 1))];
      if (!track || !target) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Safari drops a smooth scrollTo while mandatory snapping is active.
      track.style.scrollSnapType = "none";
      track.scrollTo({ left: leftOf(track, target), behavior: reduced ? "auto" : "smooth" });
      window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = window.setTimeout(() => {
        track.style.scrollSnapType = "";
      }, reduced ? 0 : 800);
    },
    [items, leftOf],
  );

  const interact = useCallback(() => {
    lastInteractionRef.current = Date.now();
  }, []);

  const next = useCallback(() => {
    interact();
    scrollToAbs(absRef.current + 1);
  }, [interact, scrollToAbs]);

  const prev = useCallback(() => {
    interact();
    scrollToAbs(absRef.current - 1);
  }, [interact, scrollToAbs]);

  const hold = useCallback(() => {
    holdRef.current += 1;
  }, []);

  const release = useCallback(() => {
    holdRef.current = Math.max(0, holdRef.current - 1);
    interact();
  }, [interact]);

  /* Position, active card, parallax, and the silent re-centre. */
  useEffect(() => {
    const track = trackRef.current;
    if (!track || count < 1) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let settleTimer = 0;
    let onscreen = false;
    let last = -1;

    const restoreSnap = () => {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          track.style.scrollSnapType = "";
        }),
      );
    };

    const update = () => {
      frame = 0;
      const list = items();
      if (list.length === 0) return;
      const trackBox = track.getBoundingClientRect();
      const centre = trackBox.left + trackBox.width / 2;

      let nearest = 0;
      let best = Infinity;
      for (let i = 0; i < list.length; i += 1) {
        const item = list[i];
        if (!item) continue;
        const box = item.getBoundingClientRect();
        const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
        const distance = Math.abs(box.left - trackBox.left - pad);
        if (distance < best) {
          best = distance;
          nearest = i;
        }
        if (!reduced) {
          const span = trackBox.width / 2 + box.width / 2;
          const shift = span > 0 ? Math.max(-1, Math.min(1, (box.left + box.width / 2 - centre) / span)) : 0;
          item.style.setProperty("--shift", shift.toFixed(4));
        }
      }
      absRef.current = nearest;
      const logical = nearest % count;
      if (logical !== last) {
        last = logical;
        setActive(logical);
      }
    };

    const settle = () => {
      const list = items();
      const abs = absRef.current;
      if (abs >= count && abs < count * 2) return;
      const to = abs < count ? abs + count : abs - count;
      const from = list[abs];
      const dest = list[to];
      if (!from || !dest) return;
      track.style.scrollSnapType = "none";
      track.scrollLeft += leftOf(track, dest) - leftOf(track, from);
      absRef.current = to;
      restoreSnap();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, SETTLE_MS);
    };

    const place = () => {
      const list = items();
      const target = list[absRef.current];
      if (!target) return;
      track.style.scrollSnapType = "none";
      track.scrollLeft = leftOf(track, target);
      update();
      restoreSnap();
    };

    const gate = new IntersectionObserver(([entry]) => {
      onscreen = entry?.isIntersecting ?? false;
    });
    gate.observe(track);

    track.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", place);
    absRef.current = count;
    place();

    /* Autoplay. */
    let timer = 0;
    if (!reduced && count > 1) {
      timer = window.setInterval(() => {
        if (holdRef.current > 0 || document.hidden || !onscreen) return;
        if (Date.now() - lastInteractionRef.current < QUIET_MS) return;
        scrollToAbs(absRef.current + 1);
      }, intervalMs);
    }

    return () => {
      gate.disconnect();
      track.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", place);
      window.clearInterval(timer);
      window.clearTimeout(settleTimer);
      window.clearTimeout(snapTimerRef.current);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count, intervalMs, items, leftOf, scrollToAbs]);

  /* Mouse drag; touch is left to native scrolling. */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let startX = 0;
    let startLeft = 0;
    let pointer: number | null = null;

    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      pointer = event.pointerId;
      startX = event.clientX;
      startLeft = track.scrollLeft;
      draggedRef.current = false;
    };
    const onMove = (event: PointerEvent) => {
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
    const end = (event: PointerEvent) => {
      if (pointer !== event.pointerId) return;
      if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
      pointer = null;
      track.style.cursor = "";
      lastInteractionRef.current = Date.now();
      window.setTimeout(() => {
        draggedRef.current = false;
      }, 0);
    };
    const swallowClick = (event: MouseEvent) => {
      if (!draggedRef.current) return;
      event.preventDefault();
      event.stopPropagation();
    };

    track.addEventListener("pointerdown", onDown);
    track.addEventListener("pointermove", onMove);
    track.addEventListener("pointerup", end);
    track.addEventListener("pointercancel", end);
    track.addEventListener("click", swallowClick, true);
    return () => {
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerup", end);
      track.removeEventListener("pointercancel", end);
      track.removeEventListener("click", swallowClick, true);
    };
  }, []);

  return { trackRef, active, next, prev, hold, release, interact, scrollToAbs };
}
