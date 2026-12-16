import { defineField, defineType } from "sanity";
import { blockMembers } from "../blocks/blocks";

/**
 * A portfolio project. Mirrors `CaseStudy` in src/types/content.ts field for
 * field, so migrating the existing projects is a mapping and the frontend's
 * components do not change.
 */
export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "story", title: "Page content" },
    { name: "display", title: "Display" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "title", type: "string", group: "main", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      type: "slug",
      group: "main",
      description: "The page address: /work/<slug>. Changing it breaks existing links.",
      options: { source: "title", maxLength: 80 },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "summary", type: "string", group: "main", description: "One line under the title.", validation: (rule) => rule.required().max(160) }),
    defineField({
      name: "status",
      type: "string",
      group: "main",
      description: "Only published projects appear on the site and in the sitemap.",
      options: { list: ["draft", "published"], layout: "radio" },
      initialValue: "draft",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "pillar",
      type: "string",
      group: "main",
      description: "Decides where the project appears: Work, the Shopify showcase, or AI & Digital Products.",
      options: {
        list: [
          { title: "Branding & Design (/work)", value: "branding-design" },
          { title: "Shopify & Commerce (/shopify/work)", value: "shopify-commerce" },
          { title: "AI & Digital Products", value: "ai-digital-products" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "projectType",
      type: "string",
      group: "main",
      options: { list: ["client", "self-initiated"], layout: "radio" },
      initialValue: "client",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "kicker", type: "string", group: "main", description: "One line above the title, e.g. what kind of project this is." }),
    defineField({
      name: "disclaimer",
      type: "text",
      rows: 3,
      group: "main",
      description: "Required for every self-initiated project. Use the owner-approved non-affiliation wording.",
      hidden: ({ document }) => document?.projectType !== "self-initiated",
      validation: (rule) =>
        rule.custom((value, context) =>
          context.document?.projectType === "self-initiated" && !value ? "A self-initiated project must carry its disclaimer." : true,
        ),
    }),
    defineField({ name: "categories", type: "array", group: "main", of: [{ type: "string" }], options: { layout: "tags" }, description: "Tag pills under the title, and the /work filters." }),
    defineField({ name: "about", type: "array", group: "main", of: [{ type: "text", rows: 3 }], description: "Paragraphs for the About panel. Only what the material supports." }),
    defineField({ name: "details", type: "array", group: "main", of: [{ type: "detailRow" }] }),
    defineField({ name: "websiteUrl", type: "url", group: "main", description: "Live site, for commerce work." }),
    defineField({ name: "publishedAt", type: "datetime", group: "main" }),

    defineField({ name: "hero", type: "richImage", group: "story" }),
    defineField({ name: "blocks", title: "Page sections", type: "array", group: "story", of: blockMembers, description: "The editorial sequence. Drag to reorder." }),
    defineField({
      name: "relatedProjects",
      type: "array",
      group: "story",
      of: [{ type: "reference", to: [{ type: "project" }] }],
      description: "Shown at the end. If empty, the next projects in the same area are used.",
    }),

    defineField({ name: "cover", type: "richImage", group: "display", description: "Card image for related-project links." }),
    defineField({
      name: "card",
      title: "Homepage carousel card",
      type: "object",
      group: "display",
      description: "Optional. Without it the cover and categories are used.",
      fields: [
        defineField({ name: "image", type: "richImage" }),
        defineField({ name: "label", type: "string" }),
      ],
    }),
    defineField({ name: "logo", type: "richImage", group: "display", description: "The brand's own mark, shown on the Shopify storefront cards." }),
    defineField({ name: "featured", type: "boolean", group: "display", initialValue: false }),
    defineField({ name: "featuredOrder", type: "number", group: "display", description: "Order in the homepage carousel (lowest first)." }),
    defineField({ name: "order", type: "number", group: "display", description: "Order on /work (lowest first)." }),
    defineField({ name: "theme", type: "string", group: "display", options: { list: ["dark", "light"], layout: "radio" }, initialValue: "light" }),
    defineField({ name: "flow", type: "string", group: "display", options: { list: ["contained", "stages"], layout: "radio" }, description: "Stages: top-level sections are full-width bands." }),
    defineField({ name: "heroLayout", type: "string", group: "display", options: { list: ["natural", "cinematic"], layout: "radio" } }),
    defineField({ name: "presentation", type: "string", group: "display", options: { list: ["editorial", "bento", "gallery", "showcase"] } }),

    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  orderings: [
    { title: "Work order", name: "workOrder", by: [{ field: "order", direction: "asc" }] },
    { title: "Title", name: "title", by: [{ field: "title", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", subtitle: "summary", media: "cover", status: "status", pillar: "pillar" },
    prepare: ({ title, subtitle, media, status, pillar }) => ({
      title,
      subtitle: `${status === "published" ? "" : "DRAFT · "}${pillar ?? ""} · ${subtitle ?? ""}`,
      media,
    }),
  },
});
