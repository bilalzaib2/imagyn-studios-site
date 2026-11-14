import type { Artefact, NavLink, Pillar, PillarDetail, ServiceGroup, ShowcaseCard, StoreFeature, WorkFeature } from "@/types/content";

/**
 * Placeholder site content for Phase 7 implementation.
 * Replaces with Sanity-sourced content in Phase 8 (docs/09). Nothing here
 * is a real client, project, testimonial or metric — CLAUDE.md §6.
 */

export const siteMeta = {
  title: "Imagyn Studios | Branding, Shopify & AI Products",
  description:
    "Imagyn is an independent, design-first studio. We build distinctive brand identities, high-performing Shopify experiences and AI-powered digital products.",
};

/** Header links (spec §5.1). Insights stays a route but leaves navigation (spec §3, D-OPEN-10); Contact is the header's pill. */
export const primaryNav: NavLink[] = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/studio" },
];

/** The small-screen menu card and the footer list every page, Contact included. */
export const menuNav: NavLink[] = [
  { label: "Home", href: "/" },
  ...primaryNav,
  { label: "Contact", href: "/contact" },
];

export const footerNav: NavLink[] = menuNav.slice(1);

export const footerServicesNav: NavLink[] = [
  { label: "Branding & Design", href: "/services/branding-design" },
  { label: "Shopify & Digital Commerce", href: "/services/shopify-commerce" },
  { label: "AI & Digital Products", href: "/services/ai-digital-products" },
];

export const pillars: Pillar[] = [
  {
    slug: "branding-design",
    shortName: "Branding & Design",
    name: "Branding & Design",
    tagline: "Identity systems built to carry a point of view.",
    description:
      "Brand strategy, visual identity, typography and art direction, guidelines, packaging and digital design, one practice, one standard of craft.",
  },
  {
    slug: "shopify-commerce",
    shortName: "Shopify & Commerce",
    name: "Shopify & Digital Commerce",
    tagline: "Storefronts designed with the same rigour as a brand identity.",
    description:
      "Shopify store design and development, custom themes and sections, storefront experience and conversion, built for brands that take commerce seriously.",
  },
  {
    slug: "ai-digital-products",
    shortName: "AI & Digital Products",
    name: "AI & Digital Products",
    tagline: "Software the studio designs, builds and ships itself.",
    description:
      "AI-powered products, SaaS and web applications, product strategy and design, AI integrations, proven by Imagyn Reviews, our own shipped product.",
  },
];

export const serviceGroups: Record<Pillar["slug"], ServiceGroup[]> = {
  "branding-design": [
    {
      title: "Strategy & identity",
      items: ["Brand strategy & positioning", "Visual identity systems", "Logo design", "Brand guidelines"],
    },
    {
      title: "Craft & direction",
      items: ["Typography & art direction", "Creative direction", "Packaging & print", "UI/UX & digital design"],
    },
  ],
  "shopify-commerce": [
    {
      title: "Store design & build",
      items: ["Shopify store design", "Shopify development", "Custom themes & sections", "Storefront optimization"],
    },
    {
      title: "Experience & scale",
      items: ["E-commerce experiences", "Custom Shopify functionality", "Integrations", "Ongoing support"],
    },
  ],
  "ai-digital-products": [
    {
      title: "Product",
      items: ["AI-powered products", "SaaS products", "Web applications", "Product strategy & design"],
    },
    {
      title: "Build",
      items: ["AI integrations & automation", "Digital product development", "MVP builds", "Discovery sprints"],
    },
  ],
};

/** Homepage "Work" selection — the four strongest, most visually resolved real projects, per the owner's explicit instruction (2026-11-09). Not pillar-balanced by design; the full set lives at /work. */
/** Distinct process + highlight content per pillar — see PillarDetail. Keeps the three service pages genuinely different, not re-skinned copies. */
export const pillarDetails: Record<Pillar["slug"], PillarDetail> = {
  "branding-design": {
    process: [
      { title: "Discover", body: "Understand the business, the audience and the market before any visual direction starts." },
      { title: "Define", body: "A clear strategic position and a narrowed creative direction, agreed before design work scales up." },
      { title: "Design", body: "Identity system design (mark, type, colour, voice) developed as one coherent system, not isolated assets." },
      { title: "Deliver", body: "Guidelines and production-ready files handed off in a form the brand can actually use and extend." },
    ],
    highlight: {
      title: "Typography-led, from the first concept.",
      body: "Every identity starts as a typographic and editorial exercise, not a logo sketch, the same discipline this website is built with.",
    },
  },
  "shopify-commerce": {
    process: [
      { title: "Audit", body: "Review the existing store, theme and app stack against conversion, speed and maintainability." },
      { title: "Architect", body: "Plan the information architecture, theme structure and app/integration footprint before building." },
      { title: "Build", body: "Custom Shopify theme and section development, built on Shopify's own platform rather than around it." },
      { title: "Launch & support", body: "QA across devices, a careful launch, and ongoing support once the store is live." },
    ],
    highlight: {
      title: "Built on Shopify's own architecture, not around it.",
      body: "Custom themes, sections and storefront logic developed within Shopify's platform conventions, fast, maintainable and upgrade-safe, not a brittle workaround.",
    },
  },
  "ai-digital-products": {
    process: [
      { title: "Discovery sprint", body: "Define the product problem, the user and the smallest viable scope worth building." },
      { title: "Prototype", body: "Interactive prototypes to validate direction before production engineering starts." },
      { title: "Build", body: "Production-grade product engineering, including AI integrations where they genuinely serve the product." },
      { title: "Ship & iterate", body: "Launch, then iterate against real usage: the same approach used to build Imagyn Reviews." },
    ],
    highlight: {
      title: "Software designed and shipped by the same studio.",
      body: "No hand-off gap between design and engineering, Imagyn Reviews exists because the studio builds what it designs, end to end.",
    },
  },
};

/** Planned journal topics — no articles exist yet (docs/02 WS-9, D-OPEN-10). Never invented posts. */
/** Each `image` is licensed stock (public/stock/SOURCES.md) — decorative only, never a real article. */
export const insightTopics = [
  {
    category: "Design",
    title: "Brand systems",
    body: "Identity, typography and art direction.",
    image: "/stock/approach-materials.jpg",
  },
  {
    category: "Commerce",
    title: "Shopify craft",
    body: "Storefront architecture and performance.",
    image: "/stock/insights-commerce.jpg",
  },
  {
    category: "Product",
    title: "Building in public",
    body: "Lessons from shipping Imagyn Reviews.",
    image: "/stock/insights-product.jpg",
  },
];

/** Generic engagement model shown on the Studio page — process, not a claim about past clients. */
export const engagementSteps = [
  { title: "Enquiry", body: "Tell us about the brand, store or product: through the contact form or directly." },
  { title: "Proposal", body: "A scoped proposal: approach, timeline and cost, specific to the project." },
  { title: "Kickoff", body: "A working kickoff to align on goals, constraints and how we'll collaborate." },
  { title: "Delivery", body: "Regular check-ins through design and build, ending with a clean, usable handoff." },
];

export const approachPrinciples = [
  {
    title: "Design is the method",
    body: "Every engagement starts with understanding, concept and craft, whether the output is a logo, a storefront or an application.",
  },
  {
    title: "The studio builds what it designs",
    body: "No hand-off gap between the idea and the working product. Imagyn Reviews exists because we think in shipped software, not decks.",
  },
  {
    title: "Technology serves the idea",
    body: "Shopify and AI carry a design intent into working products. They are tools, not the headline.",
  },
];

/* ------------------------------------------------------------------------
 * Homepage (docs/11 §6), approved direction D-034.
 * Lines marked DRAFT are working copy for the owner to approve or replace
 * (D-034 allows clearly marked drafts). None of them states a fact about
 * clients, dates, results, location or response times.
 * `*phrase*` renders in the Gloock accent face.
 * --------------------------------------------------------------------- */

export const homeHero = {
  /** DRAFT: the final headline is still open (D-012). Taken from the owner's own Imagyn cover artwork. */
  headline: "Design that builds memorable brands",
  /** DRAFT */
  intro:
    "Imagyn is an independent, design-first studio for branding and identity, Shopify commerce, and AI-powered digital products.",
};

export const homeStatement = {
  /** DRAFT */
  line: "Most brands are designed to fit in. Ours are made to be remembered.",
};

/** Real project imagery that slides in around the statement (spec §6 row 2). Resized only; no crops through artwork. */
export const statementArtefacts: Artefact[] = [
  {
    project: "Garnier, self-initiated concept",
    image: { src: "/work/garnier/facade.jpg", alt: "Garnier rebranding concept: mint façade with the wordmark above arched windows", width: 2880, height: 1893 },
  },
  {
    project: "G3IT",
    image: { src: "/work/g3it/wall-sign.jpg", alt: "Group Three (G3IT) wall sign on a concrete façade", width: 2396, height: 2880 },
  },
  {
    project: "PGE Smart Tech",
    image: { src: "/work/pge-smart-tech/hanging-sign.jpg", alt: "PGE Smart Tech hanging sign in black with the brand gradient", width: 2131, height: 2079 },
  },
];

export const homeBand = {
  /** DRAFT */
  heading: "Design is where we start.",
  /** DRAFT, written from the confirmed positioning (CLAUDE.md §3). */
  body: "Every engagement begins the same way, whether it ends as an identity, a storefront or a piece of software: understand the business, find the idea, and craft it properly. Branding, commerce and AI products sit in one studio, so the thinking behind a brand carries all the way into what gets built.",
};

/**
 * Selected work, in order (D-034): Garnier leads, labelled as a
 * self-initiated concept; G3IT and PGE Smart Tech follow. Every slug here
 * must exist in `placeholderProjects` or the homepage card 404s.
 *
 * The showcase frames these cards at 4:5 (D-035). Each image was chosen
 * because it fills that frame without a crop cutting through a logo,
 * packaging label or typography (D-033): Garnier's product shot is square,
 * G3IT's wall sign is already 5:6, PGE's sign panel occupies the middle
 * 57% of a near-square frame. `focal` shifts the framing where it helps;
 * it never crops into a mark.
 */
export const selectedWork: WorkFeature[] = [
  {
    slug: "garnier",
    title: "Garnier",
    discipline: "Self-initiated rebranding concept",
    projectType: "self-initiated",
    image: {
      src: "/work/garnier/products.jpg",
      alt: "Garnier rebranding concept: face cream jar, face wash tube and shampoo bottle in mint green",
      width: 2000,
      height: 2000,
      focal: "38% 50%",
    },
  },
  {
    slug: "g3it",
    title: "G3IT",
    discipline: "Brand identity & guidelines",
    projectType: "client",
    image: {
      src: "/work/g3it/wall-sign.jpg",
      alt: "Group Three (G3IT) wall sign on a concrete façade",
      width: 2396,
      height: 2880,
    },
  },
  {
    slug: "pge-smart-tech",
    title: "PGE Smart Tech",
    discipline: "Brand identity & guidelines",
    projectType: "client",
    image: { src: "/work/pge-smart-tech/glass-sign.jpg", alt: "PGE Smart Tech blue glass sign mounted on a white wall", width: 2880, height: 2028 },
  },
];

/** DRAFT process wording (the owner's own is still requested, D-OPEN-25). Describes how an engagement runs; no timing promise. */
export const homeProcess = {
  heading: "We keep it simple.",
  steps: engagementSteps,
};

export const homeCta = {
  /** DRAFT */
  heading: "Have something worth designing?",
  /** DRAFT. No response-time promise until one is confirmed (D-034). */
  body: "Tell us about the brand, the store or the product, and we'll come back with how we'd approach it.",
};

/**
 * Homepage capability index (spec §6 row 5, Direct's numbered rows). Only
 * services tagged [CONFIRMED] in docs/04 are listed; [CONFIRM] items
 * (Shopify Plus, headless, MVP/discovery delivery models, retainers…) stay off.
 */
export const capabilityIndex: { pillar: Pillar["slug"]; services: string[] }[] = [
  {
    pillar: "branding-design",
    services: [
      "Brand strategy & positioning",
      "Visual identity & logo systems",
      "Typography & art direction",
      "Brand guidelines",
      "Packaging & print",
      "UI/UX & website design",
    ],
  },
  {
    pillar: "shopify-commerce",
    services: [
      "Shopify store design & development",
      "Custom themes & sections",
      "E-commerce UX",
      "Conversion-focused storefronts",
      "Custom functionality & integrations",
    ],
  },
  {
    pillar: "ai-digital-products",
    services: [
      "AI-powered products",
      "SaaS & web applications",
      "Product strategy, UX & UI",
      "AI integrations & automation",
    ],
  },
];

/**
 * Homepage Imagyn Reviews feature (spec §6 row 6, D-015). DRAFT wording that
 * describes only what the owner-supplied product graphic shows; no users,
 * pricing, platform or URL until D-OPEN-04 is answered.
 */
export const homeReviews = {
  heading: "Imagyn Reviews",
  body: "Our own product: a workspace for reading, approving and responding to customer reviews, with AI summaries of what customers are saying. Designed and built end to end by the studio.",
  image: { src: "/reviews/workspace.jpg", alt: "Imagyn Reviews workspace: a review list beside a selected review with an AI summary", width: 1235, height: 1070 },
};

/**
 * Imagyn Reviews as the flagship product inside Pillar C — a sub-feature of
 * the capability index, never a fourth pillar (D-015, spec 11 §6 row 5).
 *
 * The app icon and the public Shopify App Store listing were supplied by the
 * owner on 2026-11-14, which is the explicit approval CLAUDE.md §7 requires
 * before any Imagyn Reviews branding appears on this site. Linking out to the
 * public listing is the "featured product" treatment §7 prescribes; nothing
 * here touches the Reviews repo, hosting, data or environment.
 *
 * `brief` states only what doc 04 §4.1 already carries. No install counts,
 * ratings, launch date or customer claims — none are confirmed.
 */
export const reviewsProduct = {
  name: "Imagyn Reviews",
  brief:
    "The studio's own Shopify app: a workspace for moderating, approving and responding to customer reviews, with AI summaries of what customers are saying.",
  icon: { src: "/reviews/app-icon.svg", alt: "Imagyn Reviews app icon", width: 1200, height: 1200 },
  /** The dedicated product page. The older /work/imagyn-reviews route is kept so no link breaks. */
  pageHref: "/products/imagyn-reviews",
  /** Short line used in navigation. */
  navBrief: "Our own Shopify product reviews app, built and developed by Imagyn.",
  tagline: "Build trust with every customer review.",
  /** Public Shopify App Store listing, checked live on 2026-11-14 (HTTP 200, title "Imagyn Reviews"). */
  listingUrl: "https://apps.shopify.com/imagyn-reviews",
  listingLabel: "View on the Shopify App Store",
  /** Only what the live App Store listing and the approved brief state. No metrics, ratings or customer claims. */
  capabilities: [
    { title: "Collect reviews", body: "Product reviews and photo reviews, gathered from your customers." },
    { title: "Automated review requests", body: "Requests that go out to customers on their own." },
    { title: "Moderate and respond", body: "Read, approve and respond to reviews from one workspace." },
    { title: "AI summaries", body: "A summary of what customers are saying, alongside each review." },
    { title: "Review widgets", body: "Widgets that show reviews on your storefront." },
  ],
};

/**
 * Live Shopify storefronts built by Imagyn, supplied by the owner on
 * 2026-11-14 with the domains below. Screenshots are real captures of each
 * running shop, taken that day; logos are the brands' own marks, supplied
 * in the same folders. Nothing here is rendered, mocked up or invented.
 *
 * On the dark showcase panel the marks are rendered monochrome white — four
 * of the five are black on transparent and would otherwise be invisible.
 * The brands' real colours remain visible in the screenshot above the mark.
 */
export const commerceStores: StoreFeature[] = [
  {
    name: "Clubmaru",
    domain: "clubmaru.co",
    url: "https://clubmaru.co",
    logo: { src: "/work/shopify/clubmaru/logo.png", alt: "Clubmaru", width: 191, height: 72 },
    screenshot: { src: "/work/shopify/clubmaru/storefront.jpg", alt: "Clubmaru storefront homepage", width: 1800, height: 949 },
  },
  {
    name: "Aftermath",
    domain: "aftermathshop.com",
    url: "https://aftermathshop.com",
    logo: { src: "/work/shopify/aftermath/logo.png", alt: "Aftermath", width: 400, height: 82 },
    screenshot: { src: "/work/shopify/aftermath/storefront.jpg", alt: "Aftermath storefront homepage", width: 1800, height: 937 },
  },
  {
    name: "Titli by Sara",
    domain: "titlibysara.com",
    url: "https://titlibysara.com",
    logo: { src: "/work/shopify/titli-by-sara/logo.png", alt: "Titli by Sara", width: 295, height: 154 },
    screenshot: { src: "/work/shopify/titli-by-sara/storefront.jpg", alt: "Titli by Sara storefront homepage", width: 1800, height: 935 },
  },
  {
    name: "Grace Store",
    domain: "gracestore.pk",
    url: "https://gracestore.pk",
    logo: { src: "/work/shopify/grace-store/logo.png", alt: "Grace Store", width: 4267, height: 588 },
    screenshot: { src: "/work/shopify/grace-store/storefront.jpg", alt: "Grace Store storefront homepage", width: 1800, height: 937 },
  },
  {
    name: "ASAP Attire",
    domain: "asapattire.com",
    url: "https://asapattire.com",
    logo: { src: "/work/shopify/asap-attire/logo.png", alt: "ASAP Attire", width: 163, height: 80 },
    screenshot: { src: "/work/shopify/asap-attire/storefront.jpg", alt: "ASAP Attire storefront homepage", width: 1800, height: 930 },
  },
];

/**
 * The branding showcase cards (homepage section 1): the three identity
 * projects, Garnier leading per D-034.
 */
export const brandingCards: ShowcaseCard[] = selectedWork.map((project) => ({
  key: project.slug,
  title: project.title,
  discipline: project.discipline,
  href: `/work/${project.slug}`,
  image: project.image,
  presentation: project.presentation ?? ("artwork" as const),
}));

/**
 * The Shopify storefront cards (homepage section 2, directly below the
 * branding work). These link out to the running shops rather than to a
 * case study, so the brand's own mark is the clickable element.
 */
export const storefrontCards: ShowcaseCard[] = commerceStores.map((store) => ({
  key: store.domain,
  title: store.name,
  discipline: "Shopify storefront",
  href: store.url,
  external: true,
  image: store.screenshot,
  presentation: "screen" as const,
  logo: store.logo,
  domain: store.domain,
}));
