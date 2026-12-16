import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

/**
 * The default social-sharing card for every page: the supplied wordmark and
 * the three pillars on the site's dark ground. Generated once at build time.
 */
export const alt = "Imagyn Studios: Branding & Design, Shopify & Digital Commerce, AI & Digital Products";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public/brand/logo-white.svg"));
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "88px 96px",
          background: "#02090a",
          color: "#ffffff",
        }}
      >
        <img src={logoSrc} width={440} height={100} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 60, lineHeight: 1.1, letterSpacing: "-0.02em" }}>A design-first creative studio</div>
          <div style={{ display: "flex", gap: 28, fontSize: 28, color: "#d3d7dd" }}>
            <span>Branding & Design</span>
            <span style={{ color: "#7ee0a8" }}>·</span>
            <span>Shopify & Digital Commerce</span>
            <span style={{ color: "#7ee0a8" }}>·</span>
            <span>AI & Digital Products</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
