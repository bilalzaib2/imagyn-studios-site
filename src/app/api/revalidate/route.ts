import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { cmsEnabled } from "@/lib/cms/client";

/**
 * Sanity publishes a document, Sanity calls this URL, and only the cache
 * entries tagged with that document type are refreshed: publishing a
 * project refreshes projects, not the whole site.
 *
 * Safety:
 *  - disabled (404) unless Sanity is enabled AND SANITY_REVALIDATE_SECRET is set,
 *    so production does nothing until it is deliberately configured;
 *  - POST with a small JSON body only;
 *  - the HMAC signature Sanity adds is verified with the server-side secret;
 *  - the signature's timestamp must be recent, so a captured request cannot be replayed later;
 *  - the same delivery (idempotency key) is applied once;
 *  - only known document types are accepted, and nothing is echoed back.
 */
const ALLOWED_TYPES = new Set([
  "project",
  "siteSettings",
  "homePage",
  "servicesPage",
  "studioPage",
  "workPage",
  "shopifyWorkPage",
  "contactPage",
  "pillar",
  "product",
  "legalPage",
]);

const MAX_BODY_BYTES = 16 * 1024;
const MAX_AGE_MS = 5 * 60 * 1000;
const DEDUPE_MS = 10 * 60 * 1000;

/** Best-effort within one server instance. Revalidating twice is harmless, so this only saves work. */
const seen = new Map<string, number>();

function remember(key: string, now: number): boolean {
  for (const [k, at] of seen) if (now - at > DEDUPE_MS) seen.delete(k);
  if (seen.has(key)) return false;
  seen.set(key, now);
  return true;
}

const reply = (status: number, message: string) => Response.json({ ok: false, message }, { status });

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!cmsEnabled || !secret) return new Response("Not found", { status: 404 });

  if (!request.headers.get("content-type")?.includes("application/json")) return reply(415, "Expected JSON");
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return reply(413, "Body too large");

  // Reject old deliveries before doing any work. Sanity's timestamp is in milliseconds.
  const stamp = /t=(\d+)/.exec(request.headers.get("sanity-webhook-signature") ?? "")?.[1];
  const now = Date.now();
  if (!stamp || Math.abs(now - Number(stamp)) > MAX_AGE_MS) return reply(401, "Missing or stale signature");

  const { isValidSignature, body } = await parseBody<{ _type?: string }>(request, secret);
  if (isValidSignature !== true) return reply(401, "Invalid signature");

  const type = body?._type;
  if (!type || !ALLOWED_TYPES.has(type)) return reply(400, "Unsupported document type");

  const delivery = request.headers.get("idempotency-key");
  if (delivery && !remember(delivery, now)) return Response.json({ ok: true, duplicate: true });

  // Immediate expiry: the first visitor after a publish already sees the new content.
  revalidateTag(type, { expire: 0 });
  return Response.json({ ok: true, revalidated: type });
}

/** Everything else is refused, so the URL cannot be used to trigger anything by browsing to it. */
export function GET() {
  return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
}
