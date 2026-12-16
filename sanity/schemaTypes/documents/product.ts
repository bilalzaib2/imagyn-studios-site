import { defineField, defineType } from "sanity";

/**
 * An Imagyn-owned product. Deliberately not a `project`: a product is
 * something the studio makes and sells, not client work.
 */
export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  groups: [{ name: "main", title: "Main", default: true }, { name: "content", title: "Page content" }, { name: "seo", title: "SEO" }],
  fields: [
    defineField({ name: "name", type: "string", group: "main", validation: (rule) => rule.required() }),
    defineField({ name: "slug", type: "slug", group: "main", description: "The page address: /products/<slug>.", options: { source: "name" }, validation: (rule) => rule.required() }),
    defineField({ name: "tagline", type: "string", group: "main", validation: (rule) => rule.required() }),
    defineField({ name: "brief", type: "text", rows: 3, group: "main", description: "Only what is verified: no counts, ratings or customer claims.", validation: (rule) => rule.required() }),
    defineField({ name: "navBrief", title: "Navigation line", type: "string", group: "main" }),
    defineField({ name: "ownershipLine", type: "string", group: "main", description: "Makes clear this is an Imagyn product, not a client project." }),
    defineField({ name: "disciplines", type: "string", group: "main" }),
    defineField({ name: "listingUrl", title: "Shopify App Store URL", type: "url", group: "main", validation: (rule) => rule.required().uri({ scheme: ["https"] }) }),
    defineField({ name: "listingLabel", title: "App Store button label", type: "string", group: "main" }),
    defineField({ name: "icon", type: "richImage", group: "content" }),
    defineField({ name: "dashboardImage", type: "richImage", group: "content" }),
    defineField({ name: "workspaceImage", type: "richImage", group: "content" }),
    defineField({ name: "capabilities", title: "What it does", type: "array", of: [{ type: "titledText" }], group: "content" }),
    defineField({ name: "backLabel", type: "string", group: "content" }),
    defineField({ name: "ownershipNote", type: "string", group: "content", description: "Makes clear this is an Imagyn product, not client work." }),
    defineField({ name: "capabilitiesHeading", type: "string", group: "content" }),
    defineField({ name: "menuOwnershipLabel", title: "Menu label above the name", type: "string", group: "content" }),
    defineField({ name: "menuPageLabel", title: "Menu link to the product page", type: "string", group: "content" }),
    defineField({ name: "builtHeading", type: "string", group: "content" }),
    defineField({ name: "builtBody", type: "text", rows: 3, group: "content" }),
    defineField({ name: "ctaHeading", type: "string", group: "content" }),
    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: { select: { title: "name", subtitle: "tagline", media: "icon" } },
});
