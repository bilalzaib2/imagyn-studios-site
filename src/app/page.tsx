import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { PortfolioShowcase } from "@/components/home/PortfolioShowcase";
import { CommerceShowcase } from "@/components/home/CommerceShowcase";
import { CapabilityIndex } from "@/components/home/CapabilityIndex";
import { Process } from "@/components/home/Process";
import { StudioTeaser } from "@/components/home/StudioTeaser";
import { CtaPanel } from "@/components/modules/CtaPanel";
import { getSiteContent } from "@/lib/cms";
import { getShowcaseCards, getStorefrontCards } from "@/lib/projects";
import { siteUrl } from "@/lib/site-config";

export async function generateMetadata(): Promise<Metadata> {
  const { home } = await getSiteContent();
  return {
    title: home.seo.title,
    description: home.seo.description,
    openGraph: {
      title: home.seo.title,
      description: home.seo.description,
      url: siteUrl,
      siteName: "Imagyn Studios",
      type: "website",
      ...(home.seo.ogImage ? { images: [{ url: home.seo.ogImage }] } : {}),
    },
  };
}

export default async function HomePage() {
  const { home, pillars } = await getSiteContent();
  const [brandingCards, storefrontCards] = await Promise.all([getShowcaseCards(), getStorefrontCards()]);

  return (
    <>
      <Hero
        heading={home.heroHeading}
        intro={home.heroIntro}
        primaryLabel={home.heroPrimaryLabel}
        secondaryLabel={home.heroSecondaryLabel}
      />
      <PortfolioShowcase
        cards={brandingCards}
        headingLead={home.workHeadingLead}
        headingRest={home.workHeadingRest}
        actionLabel={home.workActionLabel}
      />
      <CommerceShowcase
        cards={storefrontCards}
        headingLead={home.storefrontsHeadingLead}
        headingRest={home.storefrontsHeadingRest}
      />
      <CapabilityIndex heading={home.capabilitiesHeading} pillars={pillars} linkPrefix={home.pillarLinkPrefix} />
      <Process heading={home.processHeading} steps={home.processSteps} />
      <StudioTeaser heading={home.teaserHeading} body={home.teaserBody} buttonLabel={home.teaserButtonLabel} />
      <CtaPanel heading={home.ctaHeading} body={home.ctaBody} buttonLabel={home.ctaButtonLabel} />
    </>
  );
}
