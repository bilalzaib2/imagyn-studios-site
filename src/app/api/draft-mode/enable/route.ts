import { defineEnableDraftMode } from "next-sanity/draft-mode";
import type { NextRequest } from "next/server";
import { sanityClient } from "@/lib/cms/client";

/**
 * Turns on draft preview for the visitor who opened it from Sanity Studio's
 * Presentation tool. Studio signs the link with a short-lived secret that
 * is checked against the dataset with the server-side read token, so a
 * guessed or reused URL does nothing. Only exists when Sanity is enabled:
 * production, which has no CONTENT_SOURCE, answers 404.
 */
export async function GET(request: NextRequest) {
  if (!sanityClient) return new Response("Not found", { status: 404 });
  const { GET: enable } = defineEnableDraftMode({ client: sanityClient });
  return enable(request);
}
