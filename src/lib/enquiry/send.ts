import { BUDGETS, type Enquiry } from "@/lib/enquiry/schema";

/**
 * Sends an enquiry through Resend's HTTP API. The call counts as a success
 * only when Resend accepts it (2xx with a message id). Nothing from the
 * submission is ever logged: on failure only Resend's status code and error
 * type are, with any email address masked, so a misconfiguration can be found.
 *
 * Required environment (server only, never NEXT_PUBLIC_):
 *   RESEND_API_KEY      API key from the owner's Resend account
 *   CONTACT_FROM_EMAIL  an address on a domain verified in Resend, e.g. "Imagyn Studios <enquiries@imagyn.co>"
 * Optional:
 *   CONTACT_TO_EMAIL    recipient, default hello@imagyn.co
 */
export const DEFAULT_RECIPIENT = "hello@imagyn.co";
const RESEND_URL = "https://api.resend.com/emails";

export type SendResult = { ok: true } | { ok: false; reason: "not-configured" | "rejected" | "unreachable" };

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Provider messages can echo an address; logs must not carry one. */
const maskEmails = (value: string) => value.replace(/[^\s@<>"']+@[^\s@<>"']+/g, "[address]").slice(0, 300);

export function buildEmail(enquiry: Enquiry) {
  const budget = BUDGETS.find((b) => b.value === enquiry.budget)?.label ?? "Not given";
  const rows: [string, string][] = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone || "Not given"],
    ["Budget", budget],
  ];
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), "", enquiry.description].join("\n");
  const html = `<table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5">${rows
    .map(([k, v]) => `<tr><td style="padding:2px 16px 2px 0;color:#555">${escapeHtml(k)}</td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table><p style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;white-space:pre-wrap">${escapeHtml(enquiry.description)}</p>`;
  return { subject: `New project enquiry from ${enquiry.name}`, text, html };
}

export async function sendEnquiry(enquiry: Enquiry, fetchImpl: typeof fetch = fetch): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from) {
    // Names only, never values.
    const missing = [!key && "RESEND_API_KEY", !from && "CONTACT_FROM_EMAIL"].filter(Boolean).join(", ");
    console.error("[contact] Email not configured; missing:", missing);
    return { ok: false, reason: "not-configured" };
  }

  const { subject, text, html } = buildEmail(enquiry);
  try {
    const response = await fetchImpl(RESEND_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT],
        reply_to: enquiry.email,
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    const body = (await response.json().catch(() => null)) as { id?: string; name?: string; message?: string } | null;
    if (response.ok && body?.id) return { ok: true };
    console.error("[contact] Resend did not accept the message", response.status, body?.name ?? "", maskEmails(body?.message ?? ""));
    return { ok: false, reason: "rejected" };
  } catch (error) {
    console.error("[contact] Resend unreachable", error instanceof Error ? error.name : "unknown");
    return { ok: false, reason: "unreachable" };
  }
}
