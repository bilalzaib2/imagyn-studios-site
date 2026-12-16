import { draftMode } from "next/headers";
import { createClient } from "next-sanity";

/**
 * Sanity is used only when the environment says so. Production has no
 * CONTENT_SOURCE, so it never reads Sanity and keeps serving the local
 * content exactly as before. The read token is a server-side secret: this
 * module must only be imported by server code.
 */
export const cmsEnabled =
  process.env.CONTENT_SOURCE === "sanity" &&
  Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) &&
  Boolean(process.env.NEXT_PUBLIC_SANITY_DATASET) &&
  Boolean(process.env.SANITY_API_READ_TOKEN);

const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-11-01";

export const sanityClient = cmsEnabled
  ? createClient({
      projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
      apiVersion,
      token: process.env.SANITY_API_READ_TOKEN,
      useCdn: false,
      perspective: "published",
    })
  : null;

/**
 * A request that cannot finish is treated as a failed request, so a network
 * black hole can never hang a page: the caller falls back to local content.
 */
const TIMEOUT_MS = 8000;

/** Safety-net refresh. The webhook revalidates by tag the moment content changes. */
const REVALIDATE_SECONDS = Number(process.env.CMS_REVALIDATE_SECONDS ?? 3600);

/** True while the visitor has switched on draft preview (see /api/draft-mode/enable). */
async function previewEnabled(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    // Outside a request (build, generateStaticParams) there is no preview.
    return false;
  }
}

/**
 * Runs a GROQ query, cached under `tags` (one per document type, so a
 * webhook can invalidate exactly what changed). Published content normally;
 * unpublished drafts too while preview is on, and never cached then.
 * Returns null on any failure or timeout so callers use the local content.
 */
export async function cmsFetch<T>(query: string, tags: string[], params: Record<string, string> = {}): Promise<T | null> {
  if (!sanityClient) return null;
  try {
    const signal = AbortSignal.timeout(TIMEOUT_MS);
    if (await previewEnabled()) {
      return await sanityClient.withConfig({ perspective: "drafts" }).fetch<T>(query, params, { signal, cache: "no-store" });
    }
    return await sanityClient.fetch<T>(query, params, { signal, next: { revalidate: REVALIDATE_SECONDS, tags } });
  } catch (error) {
    console.error("[cms] Sanity fetch failed, using local content:", error instanceof Error ? error.message : error);
    return null;
  }
}
