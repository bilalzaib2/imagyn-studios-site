"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { listenForContactClicks } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { bannerEnabled, hasAnalytics, hasMarketing } from "@/lib/consent-config";
import { disableAnalytics, disableMarketing, enableAnalytics, enableMarketing } from "@/lib/consent-scripts";
import { acceptAll, closePreferences, initConsent, isStale, openPreferences, rejectOptional, saveConsent, useConsent } from "@/lib/consent";

const small =
  "inline-flex h-[var(--pill-height)] items-center justify-center rounded-[var(--radius-pill)] px-5 text-[length:var(--font-size-small)] font-medium transition-colors duration-[var(--duration-fast)]";
const solid = `${small} bg-white text-black hover:bg-white/90`;
const outline = `${small} border border-[var(--color-text)] text-[color:var(--color-text)] hover:bg-[var(--color-line)]`;

/**
 * The cookie consent banner, the preferences dialog, and the loader that
 * turns optional scripts on and off as the choice changes. Essential
 * storage needs no consent. Optional services load only after the visitor
 * agrees, and stop (with their cookies removed where possible) when they
 * withdraw.
 */
export function CookieConsent() {
  const { ready, consent, preferencesOpen } = useConsent();

  useEffect(() => {
    initConsent();
    return listenForContactClicks();
  }, []);

  /* Apply the choice. Runs on load and every time the choice changes. */
  useEffect(() => {
    if (!ready) return;
    if (consent?.analytics) enableAnalytics();
    else disableAnalytics();
    if (consent?.marketing) enableMarketing();
    else disableMarketing();
  }, [ready, consent]);

  // Not inside an embedded frame: that is Studio previewing the site, where a banner only gets in the editor's way.
  const embedded = ready && window.self !== window.top;
  // A choice from before the Meta Pixel was added is asked again only while the pixel is configured.
  const unanswered = consent === null || (isStale(consent) && hasMarketing);
  const showBanner = ready && bannerEnabled && unanswered && !preferencesOpen && !embedded;

  return (
    <>
      {showBanner && <Banner />}
      {preferencesOpen && <PreferencesDialog />}
    </>
  );
}

/** Names only the tools that are configured, so the banner never mentions one that cannot load. */
const optionalTools = [hasAnalytics && "Analytics (Google Analytics 4)", hasMarketing && "marketing (Meta Pixel)"]
  .filter(Boolean)
  .join(" and ")
  .replace(/^m/, "M")
  .concat(hasAnalytics && hasMarketing ? " are" : " is");

function Banner() {
  return (
    <section
      aria-label="Cookie consent"
      data-consent-banner
      className="fixed inset-x-4 bottom-4 z-[var(--z-consent)] rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-[var(--color-bg-elevated)] p-5 text-[color:var(--color-text)] shadow-[0_1.5rem_3rem_-1rem_rgba(0,0,0,0.6)] sm:inset-x-auto sm:left-6 sm:w-[26rem] sm:p-6"
    >
      <p className="text-[length:var(--font-size-body)] font-medium">Your cookie choices</p>
      <p className="mt-2 text-[length:var(--font-size-small)] leading-relaxed text-[color:var(--color-text-muted)]">
        We use essential storage to run this site. {optionalTools} optional and stay off unless you agree.{" "}
        <Link href="/cookies" className="tap text-white underline underline-offset-4">
          Cookie Policy
        </Link>
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" onClick={acceptAll} className={solid}>
          Accept all
        </button>
        <button type="button" onClick={rejectOptional} className={outline}>
          Reject optional
        </button>
        <button type="button" data-consent-customize onClick={openPreferences} className={cn(small, "text-white underline underline-offset-4")}>
          Customize
        </button>
      </div>
    </section>
  );
}

function PreferencesDialog() {
  const { consent } = useConsent();
  const [analytics, setAnalytics] = useState(consent?.analytics ?? false);
  const [marketing, setMarketing] = useState(consent?.marketing ?? false);
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<Element | null>(null);

  /* Focus moves in, is trapped while open, and returns to where it came from. */
  useEffect(() => {
    returnFocus.current = document.activeElement;
    const dialog = dialogRef.current;
    const focusable = () =>
      Array.from(dialog?.querySelectorAll<HTMLElement>('button, a[href], input:not([disabled])') ?? []).filter((el) => el.offsetParent !== null);
    focusable()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePreferences();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const origin = returnFocus.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      // Back to where the visitor was. If that control was the banner's (now unmounted), wait for it to
      // reappear, and failing that use the main landmark, so focus is never dropped on the page body.
      window.setTimeout(() => {
        if (origin instanceof HTMLElement && document.contains(origin)) origin.focus();
        else (document.querySelector<HTMLElement>("[data-consent-customize]") ?? document.getElementById("main"))?.focus();
      }, 0);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[var(--z-consent)] flex items-end justify-center bg-[var(--color-scrim)] p-4 sm:items-center" onMouseDown={(e) => e.target === e.currentTarget && closePreferences()}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-consent-dialog
        className="max-h-[90svh] w-full max-w-[34rem] overflow-y-auto rounded-[var(--radius-xl)] border border-[var(--color-line)] bg-[var(--color-bg-elevated)] p-6 text-[color:var(--color-text)] shadow-[0_1.5rem_3rem_-1rem_rgba(0,0,0,0.6)] sm:p-8"
      >
        <h2 id={titleId} className="text-[length:var(--font-size-h3)] font-light leading-[var(--leading-h3)] tracking-[var(--tracking-heading)]">
          Cookie preferences
        </h2>
        <p className="mt-3 text-[length:var(--font-size-small)] leading-relaxed text-[color:var(--color-text-muted)]">
          Choose what this site may store in your browser. You can change this at any time from the footer.{" "}
          <Link href="/cookies" className="tap text-white underline underline-offset-4" onClick={closePreferences}>
            Cookie Policy
          </Link>
        </p>

        <div className="mt-6 flex flex-col">
          <Category
            name="Essential"
            description="Needed to run the site and to remember these choices. Always on."
            checked
            disabled
          />
          <Category
            name="Analytics"
            description={
              hasAnalytics
                ? "Google Analytics 4, by Google. Helps us understand how the site is used, such as which pages are viewed and whether an enquiry is sent."
                : "Would help us understand how the site is used. Not in use on this site today."
            }
            checked={analytics}
            onChange={setAnalytics}
          />
          <Category
            name="Marketing"
            description={
              hasMarketing
                ? "Meta Pixel, by Meta. Measures how visitors from our advertising use the site, such as whether an enquiry is sent."
                : "Would measure and support advertising. Not in use on this site today."
            }
            checked={marketing}
            onChange={setMarketing}
          />
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          <button type="button" onClick={() => saveConsent({ analytics, marketing })} className={solid}>
            Save preferences
          </button>
          <button type="button" onClick={acceptAll} className={outline}>
            Accept all
          </button>
          <button type="button" onClick={rejectOptional} className={outline}>
            Reject optional
          </button>
        </div>
      </div>
    </div>
  );
}

function Category({
  name,
  description,
  checked,
  disabled = false,
  onChange,
}: {
  name: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-start justify-between gap-6 border-t border-[var(--color-line)] py-4">
      <div>
        <label htmlFor={id} className="text-[length:var(--font-size-body)] font-medium">
          {name}
        </label>
        <p id={`${id}-d`} className="mt-1 text-[length:var(--font-size-small)] leading-relaxed text-[color:var(--color-text-muted)]">
          {description}
        </p>
      </div>
      <input
        id={id}
        type="checkbox"
        role="switch"
        aria-describedby={`${id}-d`}
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
        className="mt-1 size-6 shrink-0 accent-white disabled:opacity-60"
      />
    </div>
  );
}
