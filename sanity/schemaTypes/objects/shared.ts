import { defineField, defineType } from "sanity";

export const navLink = defineType({
  name: "navLink",
  title: "Link",
  type: "object",
  fields: [
    defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "href",
      type: "string",
      description: "A site path such as /work, or a full https:// address.",
      validation: (rule) =>
        rule.required().custom((value) => (!value || value.startsWith("/") || value.startsWith("https://") ? true : "Use a path starting with / or an https:// address.")),
    }),
  ],
  preview: { select: { title: "label", subtitle: "href" } },
});

export const titledText = defineType({
  name: "titledText",
  title: "Title and text",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "body", type: "text", rows: 3, validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "title", subtitle: "body" } },
});

export const serviceGroup = defineType({
  name: "serviceGroup",
  title: "Service group",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "items", type: "array", of: [{ type: "string" }], validation: (rule) => rule.required().min(1) }),
  ],
  preview: { select: { title: "title", items: "items" }, prepare: ({ title, items }) => ({ title, subtitle: (items ?? []).join(", ") }) },
});
