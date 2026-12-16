/** An image field flattened to what the site's ImageRef needs. */
const IMG =
  "{ alt, caption, fit, 'fx': hotspot.x, 'fy': hotspot.y, 'src': asset->url, 'width': asset->metadata.dimensions.width, 'height': asset->metadata.dimensions.height }";

const LEAF = `..., image${IMG}, poster${IMG}, images[]${IMG}, items[]{ ..., image${IMG} }`;
/** Stages nest blocks, and a stage can hold a stage: three levels cover every layout in use. */
const BLOCKS_L3 = `blocks[]{ ${LEAF} }`;
const BLOCKS_L2 = `blocks[]{ ${LEAF}, ${BLOCKS_L3} }`;
const BLOCKS = `blocks[]{ ${LEAF}, ${BLOCKS_L2} }`;

export const PROJECTS_QUERY = `*[_type == "project"]{
  ...,
  'slug': slug.current,
  hero${IMG},
  cover${IMG},
  logo${IMG},
  card{ label, image${IMG} },
  ${BLOCKS},
  'relatedSlugs': relatedProjects[]->slug.current,
  seo{ title, description, 'ogImage': ogImage.asset->url }
}`;

const SEO = "seo{ title, description, 'ogImage': ogImage.asset->url }";

export const SITE_QUERY = `{
  'site': *[_id == 'siteSettings'][0]{ title, description, headerCtaLabel, nav[]{ label, href }, footerTagline, footerServices[]{ label, href }, footerLinks[]{ label, href }, footerPagesHeading, footerServicesHeading, footerCopyright, legalHeading, legalLinks[]{ label, href }, cookiePreferencesLabel },
  'home': *[_id == 'homePage'][0]{ ..., processSteps[]{ title, body }, ${SEO} },
  'services': *[_id == 'servicesPage'][0]{ ..., ${SEO} },
  'work': *[_id == 'workPage'][0]{ ..., ${SEO} },
  'shopifyWork': *[_id == 'shopifyWorkPage'][0]{ ..., ${SEO} },
  'contact': *[_id == 'contactPage'][0]{ ..., ${SEO} },
  'studio': *[_id == 'studioPage'][0]{ ..., principles[]{ title, body }, processSteps[]{ title, body }, ${SEO} },
  'pillars': *[_type == 'pillar'] | order(order asc){
    'slug': slug.current, order, name, shortName, tagline, description, indexServices,
    serviceGroups[]{ title, items },
    'highlight': { 'title': highlightTitle, 'body': highlightBody },
    'process': process[]{ title, body }
  },
  'product': *[_type == 'product'][0]{
    'slug': slug.current, name, tagline, brief, navBrief, ownershipLine, disciplines, listingUrl, listingLabel,
    icon${IMG}, dashboardImage${IMG}, workspaceImage${IMG},
    capabilities[]{ title, body }, backLabel, ownershipNote, capabilitiesHeading, menuOwnershipLabel, menuPageLabel, builtHeading, builtBody, ctaHeading, ${SEO}
  }
}`;

/** Cache tags, one per document type, matching what the revalidation webhook receives as `_type`. */
export const PROJECT_TAGS = ["project"];
export const SITE_TAGS = ["siteSettings", "homePage", "servicesPage", "studioPage", "contactPage", "workPage", "shopifyWorkPage", "pillar", "product"];

export const LEGAL_TAGS = ["legalPage"];

/** Legal pages by policy. ownerReview is deliberately not selected: it is for the owner only. */
export const LEGAL_QUERY = `*[_type == "legalPage" && kind == $kind][0]{
  kind, title, summary, lastUpdated, showDraftNotice, draftNotice,
  sections[]{ heading, paragraphs, bullets },
  seo{ title, description, 'ogImage': ogImage.asset->url }
}`;
