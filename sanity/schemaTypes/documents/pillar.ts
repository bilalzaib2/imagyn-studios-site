import { defineField, defineType } from "sanity";

/** One of the three service areas. Its slug is the /services/<slug> address. */
export const pillar = defineType({
  name: "pillar",
  title: "Service",
  type: "document",
  groups: [{ name: "main", title: "Main", default: true }, { name: "detail", title: "Page content" }, { name: "seo", title: "SEO" }],
  fields: [
    defineField({ name: "name", type: "string", group: "main", validation: (rule) => rule.required() }),
    defineField({ name: "shortName", type: "string", group: "main", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      type: "slug",
      group: "main",
      description: "Fixed addresses used across the site (branding-design, shopify-commerce, ai-digital-products). Do not change.",
      validation: (rule) =>
        rule.required().custom((value) =>
          ["branding-design", "shopify-commerce", "ai-digital-products"].includes(value?.current ?? "") ? true : "Must be one of the three fixed service addresses.",
        ),
    }),
    defineField({ name: "order", type: "number", group: "main", validation: (rule) => rule.required() }),
    defineField({ name: "tagline", type: "string", group: "main", validation: (rule) => rule.required() }),
    defineField({ name: "description", type: "text", rows: 3, group: "main", validation: (rule) => rule.required() }),
    defineField({ name: "indexServices", title: "Homepage list", type: "array", of: [{ type: "string" }], group: "main", description: "Short service list shown on the homepage pillar rows." }),
    defineField({ name: "serviceGroups", type: "array", of: [{ type: "serviceGroup" }], group: "detail" }),
    defineField({ name: "highlightTitle", type: "string", group: "detail" }),
    defineField({ name: "highlightBody", type: "text", rows: 3, group: "detail" }),
    defineField({ name: "process", title: "Process steps", type: "array", of: [{ type: "titledText" }], group: "detail" }),
    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "tagline" } },
});
