import { defineField, defineType } from "sanity";

/** A label and a value for the About panel. A row that can't be filled truthfully is simply left out. */
export const detailRow = defineType({
  name: "detailRow",
  title: "Detail",
  type: "object",
  fields: [
    defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "value", type: "string", validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "label", subtitle: "value" } },
});
