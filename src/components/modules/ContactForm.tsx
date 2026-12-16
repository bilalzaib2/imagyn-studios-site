"use client";

import { useEffect, useRef, useState, type FocusEvent, type FormEvent } from "react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { BUDGETS, LIMITS, validateEnquiry, type EnquiryErrors } from "@/lib/enquiry/schema";
import { contactEmail } from "@/lib/studio-info";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[var(--color-bg-elevated)] px-4 py-3 text-[length:var(--font-size-body)] text-white outline-none placeholder:text-[color:var(--color-text-faint)] transition-[border-color,background-color] duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:border-white/20 focus:border-white/40 aria-[invalid=true]:border-[var(--color-error)]";
const labelClass = "text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]";
const errorClass = "text-[length:var(--font-size-small)] text-[color:var(--color-error)]";

type Status = "idle" | "sending" | "sent" | "failed";

/**
 * Project enquiry form. Submits to /api/contact, which validates again on the
 * server and reports success only once the email provider has accepted the
 * message. Nothing is shown as sent before that.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [message, setMessage] = useState("");
  const startedAt = useRef(0);
  const started = useRef(false);
  const confirmationRef = useRef<HTMLDivElement>(null);
  const errorSummaryRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "sent") confirmationRef.current?.focus();
    if (status === "failed") errorSummaryRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(event.currentTarget));

    const check = validateEnquiry(data);
    if (!check.ok) {
      setErrors(check.errors);
      setMessage("Please check the highlighted fields.");
      setStatus("failed");
      return;
    }

    setErrors({});
    setMessage("");
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt: startedAt.current }),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; message?: string; errors?: EnquiryErrors } | null;
      if (response.ok && result?.ok === true) {
        // The key event. Only the budget band is sent, nothing the visitor typed.
        trackEvent("generate_lead", { form_name: "contact", budget_range: check.value.budget || "not_given" });
        setStatus("sent");
        return;
      }
      setErrors(result?.errors ?? {});
      setMessage(result?.message ?? `We could not send your enquiry. Please email ${contactEmail} instead.`);
      setStatus("failed");
    } catch {
      setMessage(`We could not reach the server. Please try again, or email ${contactEmail}.`);
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div
        ref={confirmationRef}
        tabIndex={-1}
        className="animate-rise rounded-[var(--radius-xl)] border border-white/10 bg-[var(--color-bg-elevated)] p-8 outline-none sm:p-10"
      >
        <p className="text-[length:var(--font-size-h3)] font-light leading-tight">Your enquiry has been sent.</p>
        <p className="mt-3 max-w-md text-[length:var(--font-size-body)] text-[color:var(--color-text-muted)]">
          Thank you. We have received your project details and will reply to the email address you gave us.
        </p>
      </div>
    );
  }

  const sending = status === "sending";
  const fieldProps = (name: keyof EnquiryErrors) => ({
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const fieldError = (name: keyof EnquiryErrors) =>
    errors[name] ? (
      <span id={`${name}-error`} className={errorClass}>
        {errors[name]}
      </span>
    ) : null;

  /* The first time a visitor interacts with a field. A custom name, so it never merges with GA4's automatic form_start. */
  function handleFirstInput(event: FocusEvent<HTMLFormElement>) {
    const field = event.target as Element;
    if (started.current || !field.matches("input, select, textarea") || field.getAttribute("name") === "hp") return;
    started.current = true;
    trackEvent("contact_form_start", { form_name: "contact" });
  }

  return (
    <form onSubmit={handleSubmit} onFocus={handleFirstInput} noValidate aria-busy={sending} className="grid max-w-2xl gap-6">
      {/* Honeypot: hidden from people and assistive technology, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="hp" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className={labelClass}>Name</span>
          <input required name="name" type="text" autoComplete="name" maxLength={LIMITS.name} className={fieldClass} {...fieldProps("name")} />
          {fieldError("name")}
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelClass}>Email</span>
          <input required name="email" type="email" autoComplete="email" maxLength={LIMITS.email} className={fieldClass} {...fieldProps("email")} />
          {fieldError("email")}
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className={labelClass}>
            Phone <span className="text-[color:var(--color-text-faint)]">(optional, with country code)</span>
          </span>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+1 555 123 4567"
            maxLength={LIMITS.phone}
            className={fieldClass}
            {...fieldProps("phone")}
          />
          {fieldError("phone")}
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelClass}>
            Budget <span className="text-[color:var(--color-text-faint)]">(optional)</span>
          </span>
          <span className="relative block">
            <select name="budget" defaultValue="" className={cn(fieldClass, "appearance-none pr-11 [color-scheme:dark]")} {...fieldProps("budget")}>
              <option value="">Select a range</option>
              {BUDGETS.map((budget) => (
                <option key={budget.value} value={budget.value}>
                  {budget.label}
                </option>
              ))}
            </select>
            <svg aria-hidden="true" viewBox="0 0 12 8" className="pointer-events-none absolute right-4 top-1/2 h-2 w-3 -translate-y-1/2 text-[color:var(--color-text-faint)]">
              <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
          {fieldError("budget")}
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className={labelClass}>Project description</span>
        <textarea required name="description" rows={6} maxLength={LIMITS.descriptionMax} className={cn(fieldClass, "resize-y")} {...fieldProps("description")} />
        {fieldError("description")}
      </label>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex h-[var(--pill-height)] w-fit items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-white px-6 text-[length:var(--font-size-small)] font-medium text-black transition-[background-color,transform,opacity] duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:bg-white/90 active:scale-[0.98] disabled:cursor-progress disabled:opacity-70"
        >
          {sending && <span aria-hidden="true" className="size-3.5 animate-spin rounded-full border-2 border-black/30 border-t-black" />}
          {sending ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-[length:var(--font-size-small)] text-[color:var(--color-text-faint)]">
          Or email{" "}
          <a href={`mailto:${contactEmail}`} className="tap text-white underline underline-offset-4">
            {contactEmail}
          </a>
        </p>
      </div>

      {status === "failed" && (
        <p ref={errorSummaryRef} tabIndex={-1} role="alert" className={cn(errorClass, "animate-fade outline-none")}>
          {message}
        </p>
      )}
    </form>
  );
}
