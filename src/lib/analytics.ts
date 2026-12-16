/**
 * Site events for GA4 and, where Meta has an equivalent, the Meta Pixel.
 * Each reaches its tool only when that tool is loaded, which is only after
 * the visitor accepts its category (see consent-scripts.ts); otherwise the
 * call is a no-op, and a withdrawn Meta consent is revoked inside the pixel.
 * Never pass anything a visitor typed: no names, email addresses, phone
 * numbers or message text. Meta receives the event name and, for Lead, a fixed content_name.
 *
 * Page views are not sent here. gtag's config sends the first one, and GA4's
 * enhanced measurement ("page changes based on browser history events")
 * sends one per client-side navigation. Sending them here too would double count.
 */
type Params = Record<string, string | number>;
type Tracker = (...args: unknown[]) => void;

/** GA4 event name to Meta's: a standard event where one fits, else a custom one. contact_form_start has none. */
const META_EVENTS: Record<string, [method: "track" | "trackCustom", name: string, params?: Params]> = {
  generate_lead: ["track", "Lead", { content_name: "contact" }],
  email_click: ["track", "Contact"],
  phone_click: ["track", "Contact"],
  whatsapp_click: ["track", "Contact"],
  start_project_click: ["trackCustom", "StartProject"],
};

export function trackEvent(name: string, params: Params = {}) {
  const { gtag, fbq } = window as unknown as { gtag?: Tracker; fbq?: Tracker };
  gtag?.("event", name, params);
  const meta = META_EVENTS[name];
  if (meta) fbq?.(meta[0], meta[1], meta[2] ?? {});
}

/** Which kind of contact link an anchor is, if any. */
function contactLinkEvent(link: HTMLAnchorElement): string | null {
  const href = link.getAttribute("href") ?? "";
  if (href.startsWith("mailto:")) return "email_click";
  if (href.startsWith("tel:")) return "phone_click";
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return "whatsapp_click";
  if (link.dataset.analytics === "start_project") return "start_project_click";
  return null;
}

/**
 * One delegated listener for every contact link on the site, so no link
 * component needs its own handler. The parameter says where on the page
 * the click happened, never the address it leads to. Returns the cleanup.
 */
export function listenForContactClicks() {
  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element | null)?.closest?.("a");
    if (!link) return;
    const name = contactLinkEvent(link);
    if (!name) return;
    const area = link.closest("header") ? "header" : link.closest("footer") ? "footer" : "page";
    // GA4 records the page itself (page_location) on every event.
    trackEvent(name, { link_area: area });
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}
