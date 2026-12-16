import { defineLocations, type PresentationPluginOptions } from "sanity/presentation";

/**
 * Tells Studio's Presentation tool where each document appears on the site,
 * so an editor can open a document and see the page it affects in draft.
 */
const page = (title: string, href: string) => ({ locations: [{ title, href }] });

export const resolve: PresentationPluginOptions["resolve"] = {
  /** The documents behind a page, shown in Presentation's side panel. */
  mainDocuments: [
    { route: "/", filter: `_id == "homePage"` },
    { route: "/services", filter: `_id == "servicesPage"` },
    { route: "/services/:slug", filter: `_type == "pillar" && slug.current == $slug` },
    { route: "/studio", filter: `_id == "studioPage"` },
    { route: "/work", filter: `_id == "workPage"` },
    { route: "/work/:slug", filter: `_type == "project" && slug.current == $slug` },
    { route: "/shopify/work", filter: `_id == "shopifyWorkPage"` },
    { route: "/contact", filter: `_id == "contactPage"` },
    { route: "/products/:slug", filter: `_type == "product" && slug.current == $slug` },
    { route: "/:kind", filter: `_type == "legalPage" && kind == $kind` },
  ],
  locations: {
    project: defineLocations({
      select: { title: "title", slug: "slug.current", pillar: "pillar" },
      resolve: (doc) => ({
        locations: [
          { title: doc?.title ?? "Project", href: `/work/${doc?.slug}` },
          { title: doc?.pillar === "shopify-commerce" ? "Shopify work" : "Work", href: doc?.pillar === "shopify-commerce" ? "/shopify/work" : "/work" },
          { title: "Home page", href: "/" },
        ],
      }),
    }),
    pillar: defineLocations({
      select: { title: "name", slug: "slug.current" },
      resolve: (doc) => ({ locations: [{ title: doc?.title ?? "Service", href: `/services/${doc?.slug}` }, { title: "Services", href: "/services" }] }),
    }),
    product: defineLocations({
      select: { title: "name", slug: "slug.current" },
      resolve: (doc) => ({ locations: [{ title: doc?.title ?? "Product", href: `/products/${doc?.slug}` }] }),
    }),
    legalPage: defineLocations({
      select: { title: "title", kind: "kind" },
      resolve: (doc) => ({ locations: [{ title: doc?.title ?? "Legal page", href: `/${doc?.kind}` }] }),
    }),
    homePage: page("Home page", "/"),
    servicesPage: page("Services", "/services"),
    studioPage: page("Studio", "/studio"),
    workPage: page("Work", "/work"),
    shopifyWorkPage: page("Shopify work", "/shopify/work"),
    contactPage: page("Contact", "/contact"),
    siteSettings: page("Home page (header and footer on every page)", "/"),
  },
};
