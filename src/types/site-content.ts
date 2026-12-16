import type { ImageRef, PillarSlug } from "@/types/content";

/**
 * Everything on the site that is editable copy rather than a project: the
 * shape the pages read, whether it comes from the local defaults in
 * `src/lib/page-copy.ts` or from Sanity (`src/lib/cms`). One shape means
 * a page cannot tell, and cannot break, if the source changes.
 */
export interface LinkItem {
  label: string;
  href: string;
}

export interface TitledText {
  title: string;
  body: string;
}

export interface SeoCopy {
  title?: string;
  description?: string;
  /** Absolute or site-relative image address. */
  ogImage?: string;
}

export interface PillarContent {
  slug: PillarSlug;
  order: number;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  /** The short list under the pillar on the homepage. */
  indexServices: string[];
  serviceGroups: { title: string; items: string[] }[];
  highlight: { title: string; body: string };
  process: TitledText[];
}

export interface ProductContent {
  slug: string;
  pageHref: string;
  name: string;
  tagline: string;
  brief: string;
  navBrief: string;
  ownershipLine: string;
  disciplines: string;
  listingUrl: string;
  listingLabel: string;
  icon: ImageRef;
  dashboardImage: ImageRef;
  workspaceImage: ImageRef;
  capabilities: TitledText[];
  backLabel: string;
  ownershipNote: string;
  capabilitiesHeading: string;
  menuOwnershipLabel: string;
  menuPageLabel: string;
  builtHeading: string;
  builtBody: string;
  ctaHeading: string;
  seo: SeoCopy;
}

export interface SiteContent {
  site: {
    title: string;
    description: string;
    headerCtaLabel: string;
    nav: LinkItem[];
    footerTagline: string;
    footerServices: LinkItem[];
    footerLinks: LinkItem[];
    footerPagesHeading: string;
    footerServicesHeading: string;
    /** The name after "© {year}". */
    footerCopyright: string;
    legalHeading: string;
    legalLinks: LinkItem[];
    cookiePreferencesLabel: string;
  };
  home: {
    heroHeading: string;
    heroIntro: string;
    heroPrimaryLabel: string;
    heroSecondaryLabel: string;
    workHeadingLead: string;
    workHeadingRest: string;
    workActionLabel: string;
    storefrontsHeadingLead: string;
    storefrontsHeadingRest: string;
    capabilitiesHeading: string;
    processHeading: string;
    processSteps: TitledText[];
    teaserHeading: string;
    teaserBody: string;
    teaserButtonLabel: string;
    ctaHeading: string;
    ctaBody: string;
    ctaButtonLabel: string;
    pillarLinkPrefix: string;
    seo: SeoCopy;
  };
  services: {
    heading: string;
    intro: string;
    ctaHeading: string;
    ctaBody: string;
    ctaButtonLabel: string;
    learnMoreLabel: string;
    shopifyWorkLinkLabel: string;
    /** Detail pages. */
    backLabel: string;
    relatedWorkSuffix: string;
    seeAllWorkLabel: string;
    seeAllShopifyLabel: string;
    processLabel: string;
    processHeading: string;
    /** "{name}" becomes the service's short name, lower-cased. */
    pillarCtaTemplate: string;
    pillarCtaButtonLabel: string;
    seo: SeoCopy;
  };
  studio: {
    heading: string;
    intro: string;
    principlesLabel: string;
    principles: TitledText[];
    processLabel: string;
    processHeading: string;
    processSteps: TitledText[];
    ctaHeading: string;
    ctaBody: string;
    ctaButtonLabel: string;
    seo: SeoCopy;
  };
  pillars: PillarContent[];
  product: ProductContent;
  work: {
    heading: string;
    intro: string;
    allFilterLabel: string;
    shopifyLead: string;
    shopifyLinkLabel: string;
    /** Used by case-study pages. */
    breadcrumbLabel: string;
    nextProjectHeading: string;
    allWorkLabel: string;
    seo: SeoCopy;
  };
  shopifyWork: {
    breadcrumbLabel: string;
    backLabel: string;
    heading: string;
    intro: string;
    visitLabel: string;
    projectPageLabel: string;
    alsoLabel: string;
    ctaHeading: string;
    ctaPrimaryLabel: string;
    ctaSecondaryLabel: string;
    seo: SeoCopy;
  };
  contact: {
    heading: string;
    intro: string;
    nextLabel: string;
    basedInLabel: string;
    basedInText: string;
    nameLabel: string;
    emailLabel: string;
    companyLabel: string;
    websiteLabel: string;
    interestLabel: string;
    descriptionLabel: string;
    timelineLabel: string;
    submitLabel: string;
    seo: SeoCopy;
  };
}
