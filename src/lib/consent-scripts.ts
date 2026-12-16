import { GA_ID, META_PIXEL_ID } from "@/lib/consent-config";

type Tracker = (...args: unknown[]) => void;
type Fbq = Tracker & { queue: unknown[][]; loaded: boolean; version: string; push?: Tracker; callMethod?: Tracker };
type TrackingWindow = {
  dataLayer?: unknown[];
  gtag?: Tracker;
  fbq?: Fbq;
  _fbq?: unknown;
  [key: `ga-disable-${string}`]: boolean | undefined;
};

/** The third-party globals these tools define, typed in one place. */
const w = () => window as unknown as TrackingWindow;

function addScript(id: string, src: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

/** Removes cookies by name pattern on this host and its parent domains, since a tool may set them on either. */
function clearCookies(pattern: RegExp) {
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = [host, `.${host}`];
  for (let i = 1; i < parts.length - 1; i += 1) domains.push(`.${parts.slice(i).join(".")}`);
  for (const entry of document.cookie.split(";")) {
    const name = entry.split("=")[0]?.trim();
    if (!name || !pattern.test(name)) continue;
    for (const domain of domains) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}`;
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  }
}

/* Google Analytics 4. Loaded only after analytics consent. */
export function enableAnalytics() {
  if (!GA_ID) return;
  const win = w();
  win[`ga-disable-${GA_ID}`] = false;
  if (document.getElementById("gtag-js")) return;
  win.dataLayer = win.dataLayer ?? [];
  win.gtag = function gtag() {
    // gtag requires the arguments object itself, not an array copy.
    // eslint-disable-next-line prefer-rest-params
    (win.dataLayer as unknown[]).push(arguments);
  };
  win.gtag("js", new Date());
  win.gtag("config", GA_ID);
  addScript("gtag-js", `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`);
}

export function disableAnalytics() {
  if (!GA_ID) return;
  w()[`ga-disable-${GA_ID}`] = true;
  clearCookies(/^_ga(_.*)?$/);
}

/*
 * Meta Pixel. Loaded only after marketing consent. The stub mirrors Meta's
 * official snippet. The pixel counts client-side navigations as PageViews
 * itself (its history tracking), so nothing else sends them; it also drops
 * a second PageView sent by hand in the same document. autoConfig is off:
 * automatic events and page metadata read button text and form context we
 * never want sent.
 */
export function enableMarketing() {
  if (!META_PIXEL_ID) return;
  const win = w();
  if (!win.fbq) {
    const fbq: Fbq = Object.assign(
      (...args: unknown[]) => {
        if (fbq.callMethod) fbq.callMethod(...args);
        else fbq.queue.push(args);
      },
      { queue: [] as unknown[][], loaded: true, version: "2.0" },
    );
    fbq.push = fbq;
    win.fbq = fbq;
    win._fbq = fbq;
    fbq("consent", "grant");
    fbq("set", "autoConfig", false, META_PIXEL_ID);
    fbq("init", META_PIXEL_ID);
    fbq("track", "PageView");
    addScript("fb-pixel", "https://connect.facebook.net/en_US/fbevents.js");
  } else {
    win.fbq("consent", "grant");
  }
}

export function disableMarketing() {
  if (!META_PIXEL_ID) return;
  w().fbq?.("consent", "revoke");
  clearCookies(/^_fb[pc]$/);
}
