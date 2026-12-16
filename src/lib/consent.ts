"use client";

import { useSyncExternalStore } from "react";

/**
 * The visitor's cookie choices, kept in their own browser (local storage)
 * and shared across components. Essential storage is always allowed and is
 * not a choice; only analytics and marketing are.
 *
 * Bump CONSENT_VERSION when the categories or tools change in a way that
 * needs fresh consent: everyone is then asked again.
 *
 * Version 2 added the Meta Pixel. A version 1 choice was made while the
 * dialog said marketing was not in use, so it never covers Meta: one that
 * declined marketing still stands as is, one that accepted it keeps its
 * analytics choice but is asked again before Meta can load (see isStale).
 */
export const CONSENT_KEY = "imagyn-consent";
export const CONSENT_VERSION = 2;

export interface Consent {
  v: number;
  analytics: boolean;
  marketing: boolean;
  /** ISO time the choice was saved. */
  updated: string;
}

type Snapshot = { ready: boolean; consent: Consent | null; preferencesOpen: boolean };

const listeners = new Set<() => void>();
let snapshot: Snapshot = { ready: false, consent: null, preferencesOpen: false };

function emit(next: Partial<Snapshot>) {
  snapshot = { ...snapshot, ...next };
  listeners.forEach((l) => l());
}

function read(): Consent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Consent>;
    if (typeof parsed.analytics !== "boolean" || typeof parsed.marketing !== "boolean") return null;
    const updated = parsed.updated ?? "";
    if (parsed.v === CONSENT_VERSION) return { v: parsed.v, analytics: parsed.analytics, marketing: parsed.marketing, updated };
    if (parsed.v === 1) {
      // Declining marketing covers nothing new, so it carries over; accepting it did not cover Meta, so marketing stays off.
      return parsed.marketing
        ? { v: 1, analytics: parsed.analytics, marketing: false, updated }
        : { v: CONSENT_VERSION, analytics: parsed.analytics, marketing: false, updated };
    }
    return null;
  } catch {
    // Storage can be blocked or corrupted: treat as "no choice yet", never as consent.
    return null;
  }
}

/** Called once on the client. Until then the snapshot is not ready, so server and first client render agree. */
export function initConsent() {
  if (snapshot.ready) return;
  emit({ ready: true, consent: read() });
  window.addEventListener("storage", (event) => {
    if (event.key === CONSENT_KEY) emit({ consent: read() });
  });
}

/** A carried-over choice that still needs the visitor's answer for the current tools. */
export const isStale = (consent: Consent | null) => consent !== null && consent.v !== CONSENT_VERSION;

export function saveConsent(choice: { analytics: boolean; marketing: boolean }) {
  const consent: Consent = { v: CONSENT_VERSION, ...choice, updated: new Date().toISOString() };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
  } catch {
    // If storage is blocked the choice still applies for this page view.
  }
  emit({ consent, preferencesOpen: false });
}

export const acceptAll = () => saveConsent({ analytics: true, marketing: true });
export const rejectOptional = () => saveConsent({ analytics: false, marketing: false });
export const openPreferences = () => emit({ preferencesOpen: true });
export const closePreferences = () => emit({ preferencesOpen: false });

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
const getSnapshot = () => snapshot;
/** One constant object: React requires the server snapshot to be referentially stable. */
const SERVER_SNAPSHOT: Snapshot = { ready: false, consent: null, preferencesOpen: false };
const getServerSnapshot = () => SERVER_SNAPSHOT;

export function useConsent(): Snapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
