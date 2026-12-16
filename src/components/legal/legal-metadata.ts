import type { Metadata } from "next";
import { getLegalPage } from "@/lib/cms";
import { defaultOgImage } from "@/lib/seo";
import type { LegalKind } from "@/types/legal";

/** Title, description, a canonical address of its own, and Open Graph for a policy page. */
export async function legalMetadata(kind: LegalKind): Promise<Metadata> {
  const page = await getLegalPage(kind);
  const title = page.seo.title ?? `${page.title} | Imagyn Studios`;
  const description = page.seo.description ?? page.summary;
  const path = `/${kind}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", images: page.seo.ogImage ? [{ url: page.seo.ogImage }] : [defaultOgImage] },
  };
}
