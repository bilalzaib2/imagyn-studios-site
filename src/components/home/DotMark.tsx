"use client";

import { useEffect, useRef } from "react";

/* Field geometry, in dot-spacing units. The Imagyn mark is a 3×3 grid of
   circles with an empty centre: large discs on the edges' midpoints, small
   ones at the corners (public/brand/logo-black.svg). Here it's drawn by
   darkening the field dots that fall inside each of those circles. */
const COLS = 17;
const ROWS = 13;
const MARK_STEP = 4;
const LARGE = 1.55;
const SMALL = 1.05;
const MARK: [number, number, number][] = [
  [-1, -1, SMALL], [0, -1, LARGE], [1, -1, SMALL],
  [-1, 0, LARGE], [1, 0, LARGE],
  [-1, 1, SMALL], [0, 1, LARGE], [1, 1, SMALL],
];

const BASE_RADIUS = 0.09;
const MARK_RADIUS = 0.17;
const HOVER_REACH = 3.2;
const HOVER_SCALE = 0.7;
const EASE = 0.18;

function readToken(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/**
 * Hero visual (spec §6 row 1): Incroy's dot field, rebuilt so the dots
 * spell the Imagyn mark. Dots near the pointer swell, then settle. The
 * canvas sleeps when off-screen; touch and reduced motion get the static mark.
 */
export function DotMark() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const ink = readToken("--color-ink");
    const faint = readToken("--color-ink-3");
    const still =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover)").matches;

    const cx = (COLS - 1) / 2;
    const cy = (ROWS - 1) / 2;
    const dots = Array.from({ length: COLS * ROWS }, (_, k) => {
      const x = k % COLS;
      const y = Math.floor(k / COLS);
      const inMark = MARK.some(([mx, my, r]) => Math.hypot(x - (cx + mx * MARK_STEP), y - (cy + my * MARK_STEP)) <= r);
      return { x, y, inMark, scale: 0 };
    });

    let unit = 0;
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let visible = true;

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      unit = rect.width / COLS;
      draw();
    }

    function draw() {
      if (!canvas || !ctx) return;
      let moving = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const dot of dots) {
        const px = (dot.x + 0.5) * unit;
        const py = (dot.y + 0.5) * unit;
        let target = 0;
        if (pointer) {
          const d = Math.hypot(px - pointer.x, py - pointer.y) / unit;
          target = Math.max(0, 1 - d / HOVER_REACH);
        }
        dot.scale += (target - dot.scale) * EASE;
        if (Math.abs(target - dot.scale) > 0.002) moving = true;
        const radius = (dot.inMark ? MARK_RADIUS : BASE_RADIUS) * unit * (1 + dot.scale * HOVER_SCALE);
        ctx.globalAlpha = dot.inMark ? 1 : 0.35 + dot.scale * 0.65;
        ctx.fillStyle = dot.inMark || dot.scale > 0.5 ? ink : faint;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      frame = moving && visible ? requestAnimationFrame(draw) : 0;
    }

    function wake() {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    }

    function onMove(event: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      wake();
    }

    function onLeave() {
      pointer = null;
      wake();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    visibility.observe(canvas);

    const host = canvas.parentElement;
    if (!still && host) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
    }

    return () => {
      resizeObserver.disconnect();
      visibility.disconnect();
      host?.removeEventListener("pointermove", onMove);
      host?.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="relative w-full" style={{ aspectRatio: `${COLS} / ${ROWS}` }}>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
    </div>
  );
}
