import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { cmsEnabled } from "@/lib/cms/client";

/** Turns draft preview off and returns to the page the visitor was on. */
export async function GET(request: Request) {
  if (!cmsEnabled) return new Response("Not found", { status: 404 });
  (await draftMode()).disable();
  const path = new URL(request.url).searchParams.get("path") ?? "/";
  // Same-site paths only: never an open redirect.
  redirect(path.startsWith("/") && !path.startsWith("//") ? path : "/");
}
