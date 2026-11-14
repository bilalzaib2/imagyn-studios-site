"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { pillars } from "@/lib/content";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[var(--color-bg-elevated)] px-4 py-3 text-[length:var(--font-size-body)] text-white outline-none placeholder:text-[color:var(--color-text-faint)] focus:border-white/25 transition-colors";
const labelClass = "text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]";

export function ContactForm() {
  const searchParams = useSearchParams();
  const preselectedPillar = searchParams.get("pillar");
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitted");
  }

  if (status === "submitted") {
    return (
      <div className="rounded-[var(--radius-xl)] border border-white/10 bg-[var(--color-bg-elevated)] p-8">
        <p className="text-[length:var(--font-size-h3)] font-light leading-tight">Thank you.</p>
        <p className="mt-3 max-w-md text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]">
          This form isn&rsquo;t connected to an inbox yet, a delivery service is still pending
          approval. For now, please reach out directly once contact details are published.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid max-w-2xl gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className={labelClass}>Name</span>
          <input required name="name" type="text" className={fieldClass} />
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelClass}>Email</span>
          <input required name="email" type="email" className={fieldClass} />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className={labelClass}>Company</span>
          <input name="company" type="text" className={fieldClass} />
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelClass}>Website (optional)</span>
          <input name="website" type="url" className={fieldClass} />
        </label>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className={labelClass}>Area of interest</legend>
        <div className="mt-1 flex flex-wrap gap-4">
          {pillars.map((pillar) => (
            <label key={pillar.slug} className="flex items-center gap-2 text-[length:var(--font-size-small)] text-[color:var(--color-text-muted)]">
              <input
                type="checkbox"
                name="pillar"
                value={pillar.slug}
                defaultChecked={preselectedPillar === pillar.slug}
                className="accent-white"
              />
              {pillar.shortName}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2">
        <span className={labelClass}>Project description</span>
        <textarea required name="description" rows={5} className={fieldClass} />
      </label>

      <label className="flex flex-col gap-2">
        <span className={labelClass}>Timeline</span>
        <input name="timeline" type="text" className={fieldClass} />
      </label>

      <button
        type="submit"
        className="h-[var(--pill-height)] w-fit rounded-[var(--radius-pill)] bg-white px-6 text-[length:var(--font-size-small)] font-medium text-black transition-colors hover:bg-white/90"
      >
        Send enquiry
      </button>
    </form>
  );
}
