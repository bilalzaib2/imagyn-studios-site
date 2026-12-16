import { createHash } from "node:crypto";
import type { NextRequest } from "next/server";
import { validateEnquiry } from "@/lib/enquiry/schema";
import { sendEnquiry } from "@/lib/enquiry/send";

/**
 * Project enquiries. A submission is reported as sent only when the email
 * provider has accepted it. Protections, in order: size cap, same-origin
 * check, honeypot, minimum fill time, per-visitor and overall rate limits,
 * then server-side validation. Submissions are never logged.
 */
const MAX_BODY_BYTES = 16 * 1024;
/** A human cannot fill in the form faster than this; a script usually does. */
const MIN_FILL_MS = 3_000;
const MAX_FILL_MS = 24 * 60 * 60 * 1000;
const WINDOW_MS = 60 * 60 * 1000;
const PER_VISITOR = 5;
const OVERALL = 60;

/**
 * Best-effort, per server instance: serverless instances do not share memory,
 * so this slows abuse but does not strictly cap it. A shared store would be
 * needed for a hard limit.
 */
const hits = new Map<string, number[]>();

function allow(key: string, limit: number, now: number): boolean {
  const recent = (hits.get(key) ?? []).filter((at) => now - at < WINDOW_MS);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}

/** Messages already accepted, by content hash: a resubmission within the window is not sent twice. */
const DUPLICATE_MS = 10 * 60 * 1000;
const accepted = new Map<string, number>();

const reply = (status: number, body: Record<string, unknown>) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

function sameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!request.headers.get("content-type")?.includes("application/json")) return reply(415, { ok: false, message: "Unsupported request." });
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return reply(413, { ok: false, message: "That message is too long." });
  if (!sameOrigin(request)) return reply(403, { ok: false, message: "Request not allowed." });

  let input: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return reply(413, { ok: false, message: "That message is too long." });
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("shape");
    input = parsed as Record<string, unknown>;
  } catch {
    return reply(400, { ok: false, message: "We could not read that request." });
  }

  // Bots fill every field; the honeypot is hidden from people.
  if (typeof input.hp === "string" && input.hp !== "") return reply(400, { ok: false, message: "We could not send that message." });
  const now = Date.now();
  const elapsed = now - Number(input.startedAt);
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
    return reply(400, { ok: false, message: "That was sent too quickly. Please check your details and try again." });
  }

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow(`v:${visitor}`, PER_VISITOR, now) || !allow("all", OVERALL, now)) {
    return reply(429, { ok: false, message: "Too many enquiries just now. Please try again later or email hello@imagyn.co." });
  }

  const result = validateEnquiry(input);
  if (!result.ok) return reply(422, { ok: false, message: "Please check the highlighted fields.", errors: result.errors });

  for (const [key, at] of accepted) if (now - at > DUPLICATE_MS) accepted.delete(key);
  const fingerprint = createHash("sha256").update(`${result.value.email}\n${result.value.description}`).digest("hex");
  // Already delivered to the provider moments ago (a double click, a retry after a slow response).
  if (accepted.has(fingerprint)) return reply(200, { ok: true });

  const sent = await sendEnquiry(result.value);
  if (sent.ok) {
    accepted.set(fingerprint, now);
    return reply(200, { ok: true });
  }
  // Not configured or refused: never pretend it was sent.
  return reply(sent.reason === "not-configured" ? 503 : 502, {
    ok: false,
    message: "We could not send your enquiry. Please email hello@imagyn.co instead.",
  });
}

/** Everything else is refused. */
export function GET() {
  return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
}
