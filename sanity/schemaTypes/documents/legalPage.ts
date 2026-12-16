import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * A policy page (privacy, terms, cookies, accessibility). Plain headings and
 * paragraphs, deliberately not a page builder, so every word and the
 * last-updated date are editable and nothing else can be added by accident.
 */
export const legalSection = defineType({
  name: "legalSection",
  title: "Section",
  type: "object",
  fields: [
    defineField({ name: "heading", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "paragraphs", type: "array", of: [defineArrayMember({ type: "text", rows: 4 })] }),
    defineField({ name: "bullets", type: "array", of: [defineArrayMember({ type: "text", rows: 2 })], description: "Optional list shown after the paragraphs." }),
  ],
  preview: { select: { title: "heading", subtitle: "paragraphs.0" } },
});

export const legalPage = defineType({
  name: "legalPage",
  title: "Legal page",
  type: "document",
  groups: [{ name: "main", title: "Page", default: true }, { name: "review", title: "Owner review" }, { name: "seo", title: "SEO" }],
  fields: [
    defineField({
      name: "kind",
      title: "Policy",
      type: "string",
      group: "main",
      description: "Fixed: decides the page address (/privacy, /terms, /cookies, /accessibility).",
      options: { list: ["privacy", "terms", "cookies", "accessibility"], layout: "radio" },
      readOnly: ({ document }) => Boolean(document?._createdAt),
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "slug", type: "slug", group: "main", hidden: true }),
    defineField({ name: "title", type: "string", group: "main", validation: (rule) => rule.required() }),
    defineField({ name: "summary", type: "text", rows: 2, group: "main", description: "One line under the title." }),
    defineField({
      name: "lastUpdated",
      title: "Last updated",
      type: "date",
      group: "main",
      description: "Shown at the top of the page. Change it whenever the text changes in a meaningful way.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "showDraftNotice", title: "Show the draft notice", type: "boolean", group: "main", initialValue: true, description: "Turn off once the text has been reviewed and approved." }),
    defineField({ name: "draftNotice", type: "text", rows: 2, group: "main" }),
    defineField({ name: "sections", type: "array", of: [defineArrayMember({ type: "legalSection" })], group: "main", validation: (rule) => rule.required().min(1) }),
    defineField({
      name: "ownerReview",
      title: "Needs owner review",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 2 })],
      group: "review",
      description: "Missing or unverified facts. Visible only here, never on the website. Delete an item once it is resolved.",
    }),
    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  preview: {
    select: { title: "title", kind: "kind", date: "lastUpdated", review: "ownerReview" },
    prepare: ({ title, kind, date, review }) => ({
      title,
      subtitle: `/${kind ?? ""} · updated ${date ?? "?"}${review?.length ? ` · ${review.length} to review` : ""}`,
    }),
  },
});
