import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-config";

/**
 * Title, description, canonical and Open Graph for one page. Next.js does not
 * merge openGraph objects, so a page that sets none inherits the home page's
 * og:url and og:title; every page uses this instead.
 */
/**
 * The site-wide sharing card (src/app/opengraph-image.tsx). Listed explicitly
 * because a page that sets its own openGraph replaces the inherited image.
 */
export const defaultOgImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "Imagyn Studios" };

/** A missing title or description (an optional CMS field) falls back to the site defaults from the root layout. */
export function pageMetadata(title: string | undefined, description: string | undefined, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: `${siteUrl}${path}`, siteName: "Imagyn Studios", type: "website", images: [defaultOgImage] },
    twitter: { card: "summary_large_image", title, description },
  };
}
