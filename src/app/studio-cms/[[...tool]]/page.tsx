import { NextStudio } from "next-sanity/studio";

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

/**
 * Sanity Studio, embedded. The config is loaded only when the project is
 * configured, so a build without Sanity variables (for example the live
 * site's) still succeeds and this page simply explains what is missing.
 */
export default async function StudioPage() {
  const configured = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_DATASET);

  if (!configured) {
    return (
      <div style={{ padding: "4rem 2rem", fontFamily: "system-ui, sans-serif", color: "#fff" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 400 }}>Sanity Studio is not configured</h1>
        <p style={{ marginTop: "1rem", maxWidth: "40rem", color: "#a9a9a9" }}>
          Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET (see .env.example), then restart.
        </p>
      </div>
    );
  }

  const config = (await import("../../../../sanity.config")).default;
  return <NextStudio config={config} />;
}
