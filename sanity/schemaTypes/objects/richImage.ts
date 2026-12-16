import { defineField, defineType } from "sanity";

/**
 * An image with what the frontend's `ImageRef` needs. Width and height come
 * from the asset's own metadata, and the hotspot replaces the hand-written
 * `focal` object-position, so editors crop by eye and nothing is typed.
 */
export const richImage = defineType({
  name: "richImage",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description: "Describe what the image shows. Required for accessibility.",
      validation: (rule) => rule.required().max(200),
    }),
    defineField({ name: "caption", type: "string" }),
    defineField({
      name: "fit",
      title: "Fit",
      type: "string",
      description: "Contain for flat plates (logos, palettes, type specimens) that a crop would cut into.",
      options: { list: ["cover", "contain"], layout: "radio" },
      initialValue: "cover",
    }),
  ],
});
