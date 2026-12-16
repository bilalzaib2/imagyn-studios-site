"use client";

import { openPreferences } from "@/lib/consent";

/** Reopens the cookie preferences panel from anywhere (the footer). */
export function CookiePreferencesButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" onClick={openPreferences} className={className}>
      {label}
    </button>
  );
}
