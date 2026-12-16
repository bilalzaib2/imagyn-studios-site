import type { Metadata } from "next";
import { SiteChrome } from "@/components/modules/SiteChrome";
import { Footer } from "@/components/modules/Footer";
import { bodyFont } from "@/lib/fonts";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import { getSiteContent } from "@/lib/cms";
import { cmsEnabled } from "@/lib/cms/client";
import { siteUrl } from "@/lib/site-config";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getSiteContent();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: site.title, template: "%s" },
    description: site.description,
    alternates: { canonical: "/" },
    openGraph: {
      title: site.title,
      description: site.description,
      url: siteUrl,
      siteName: "Imagyn Studios",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: site.title,
      description: site.description,
    },
  };
}


export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { site, product } = await getSiteContent();
  // Only while an editor has opened a draft preview from Studio (never in production, which has no CMS).
  const previewing = cmsEnabled && (await draftMode()).isEnabled;
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#organization`,
    name: "Imagyn Studios",
    url: siteUrl,
    description: site.description,
    areaServed: "Worldwide",
  };
  return (
    <html lang="en" className={bodyFont.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SiteChrome
          nav={site.nav}
          ctaLabel={site.headerCtaLabel}
          product={product}
          footer={
            <Footer
              tagline={site.footerTagline}
              nav={site.nav}
              services={site.footerServices}
              links={site.footerLinks}
              pagesHeading={site.footerPagesHeading}
              servicesHeading={site.footerServicesHeading}
              copyright={site.footerCopyright}
              legalHeading={site.legalHeading}
              legalLinks={site.legalLinks}
              cookieLabel={site.cookiePreferencesLabel}
            />
          }
        >
          {children}
        </SiteChrome>
        {previewing && <VisualEditing />}
      </body>
    </html>
  );
}
