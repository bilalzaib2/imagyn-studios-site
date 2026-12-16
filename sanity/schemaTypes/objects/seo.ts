import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.max(70).warning("Over 70 characters may be cut off in search results.") }),
    defineField({ name: "description", type: "text", rows: 3, validation: (rule) => rule.max(180).warning("Over 180 characters may be cut off in search results.") }),
    defineField({ name: "ogImage", title: "Social image", type: "richImage" }),
  ],
});
