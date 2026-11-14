"use client";

import { useState, type FormEvent } from "react";

/**
 * UI-complete newsletter signup, matching REF-007's footer composition.
 * Not yet wired to a delivery service — same honest-disclosure pattern as
 * ContactForm (docs/08 §6 cost decision still pending).
 */
export function FooterSignup() {
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitted");
  }

  if (status === "submitted") {
    return (
      <p className="mt-6 max-w-xs text-[length:var(--font-size-small)] text-[color:var(--color-paper)]/70">
        Thanks, this list isn&rsquo;t connected to a delivery service yet, so nothing was
        actually sent.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 max-w-xs">
      <label htmlFor="footer-email" className="text-[length:var(--font-size-small)] text-[color:var(--color-paper)]/70">
        Get occasional notes on design, commerce and product.
      </label>
      <div className="mt-3 flex items-center border-b border-[var(--color-border-dark)] focus-within:border-[var(--color-paper)]">
        <input
          id="footer-email"
          type="email"
          required
          placeholder="Your email"
          className="w-full bg-transparent py-2 text-[length:var(--font-size-small)] text-[color:var(--color-paper)] placeholder:text-[color:var(--color-paper)]/40"
        />
        <button type="submit" aria-label="Sign up" className="shrink-0 py-2 pl-3 text-[color:var(--color-paper)]/70 transition-colors hover:text-[color:var(--color-accent)]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </form>
  );
}
