import { defineArrayMember, defineField, defineType } from "sanity";

const frame = defineField({
  name: "frame",
  type: "string",
  description: "Square drops the rounded corners, for imagery that should read as a plate.",
  options: { list: ["rounded", "square"], layout: "radio" },
  initialValue: "rounded",
});

const hex = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export const mediaBlock = defineType({
  name: "mediaBlock",
  title: "Image",
  type: "object",
  fields: [
    defineField({
      name: "layout",
      type: "string",
      description: "bleed: edge to edge. stage: near full width. wide: editorial stage. full: reading width. inset: narrower, aligned left or right.",
      options: { list: ["bleed", "stage", "wide", "full", "inset"] },
      initialValue: "wide",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "align", type: "string", options: { list: ["left", "center", "right"], layout: "radio" } }),
    defineField({ name: "width", type: "string", options: { list: ["half", "two-thirds", "full"], layout: "radio" } }),
    frame,
    defineField({ name: "image", type: "richImage", validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "layout", media: "image", subtitle: "image.alt" } },
});

export const mediaPairBlock = defineType({
  name: "mediaPairBlock",
  title: "Image pair",
  type: "object",
  fields: [
    defineField({ name: "ratio", type: "string", options: { list: ["50-50", "60-40", "40-60"], layout: "radio" }, initialValue: "50-50" }),
    frame,
    defineField({ name: "align", type: "string", options: { list: ["start", "center", "end"], layout: "radio" } }),
    defineField({
      name: "images",
      type: "array",
      of: [defineArrayMember({ type: "richImage" })],
      validation: (rule) => rule.required().length(2),
    }),
  ],
  preview: { select: { title: "ratio", media: "images.0" } },
});

export const statementBlock = defineType({
  name: "statementBlock",
  title: "Statement",
  type: "object",
  fields: [
    defineField({ name: "text", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: "muted", type: "text", rows: 2, description: "Continues the sentence in the quieter tone." }),
  ],
  preview: { select: { title: "text" } },
});

export const featureBlock = defineType({
  name: "featureBlock",
  title: "Feature (image with text)",
  type: "object",
  fields: [
    defineField({ name: "side", title: "Image side", type: "string", options: { list: ["left", "right"], layout: "radio" } }),
    frame,
    defineField({ name: "image", type: "richImage", validation: (rule) => rule.required() }),
    defineField({ name: "heading", type: "string" }),
    defineField({ name: "body", type: "text", rows: 4, validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "heading", subtitle: "body", media: "image" } },
});

export const chapterBlock = defineType({
  name: "chapterBlock",
  title: "Chapter marker",
  type: "object",
  fields: [
    defineField({ name: "index", type: "string" }),
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "note", type: "text", rows: 2 }),
  ],
  preview: { select: { title: "title", subtitle: "index" } },
});

export const galleryBlock = defineType({
  name: "galleryBlock",
  title: "Gallery",
  type: "object",
  fields: [
    defineField({ name: "columns", type: "number", options: { list: [2, 3] }, initialValue: 2 }),
    defineField({ name: "images", type: "array", of: [defineArrayMember({ type: "richImage" })], validation: (rule) => rule.required().min(2) }),
  ],
  preview: { select: { title: "columns", media: "images.0" }, prepare: ({ title, media }) => ({ title: `Gallery, ${title ?? 2} columns`, media }) },
});

export const bentoBlock = defineType({
  name: "bentoBlock",
  title: "Bento grid",
  type: "object",
  fields: [
    defineField({
      name: "items",
      type: "array",
      validation: (rule) => rule.required().min(2),
      of: [
        defineArrayMember({
          type: "object",
          name: "bentoItem",
          fields: [
            defineField({ name: "image", type: "richImage", validation: (rule) => rule.required() }),
            defineField({ name: "span", type: "string", options: { list: ["1x1", "2x1", "1x2", "2x2"] }, initialValue: "1x1" }),
          ],
          preview: { select: { title: "span", media: "image" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Bento grid" }) },
});

export const quoteBlock = defineType({
  name: "quoteBlock",
  title: "Quote",
  type: "object",
  description: "Only real, attributed words. Never write a quote to fill space.",
  fields: [
    defineField({ name: "text", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: "attribution", type: "string", validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "text", subtitle: "attribution" } },
});

export const textBlock = defineType({
  name: "textBlock",
  title: "Text",
  type: "object",
  fields: [
    defineField({ name: "heading", type: "string" }),
    defineField({ name: "body", type: "text", rows: 5, validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "heading", subtitle: "body" } },
});

export const paletteBlock = defineType({
  name: "paletteBlock",
  title: "Colour palette",
  type: "object",
  description: "Only where a brand book actually documents the colours.",
  fields: [
    defineField({ name: "note", type: "string" }),
    defineField({ name: "frame", type: "string", options: { list: ["rounded", "square"], layout: "radio" } }),
    defineField({ name: "width", type: "string", options: { list: ["text", "wide"], layout: "radio" } }),
    defineField({
      name: "swatches",
      type: "array",
      validation: (rule) => rule.required().min(1),
      of: [
        defineArrayMember({
          type: "object",
          name: "swatch",
          fields: [
            defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "hex",
              title: "Hex",
              type: "string",
              validation: (rule) => rule.required().regex(hex, { name: "hex colour" }),
            }),
          ],
          preview: { select: { title: "name", subtitle: "hex" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Colour palette" }) },
});

export const screensBlock = defineType({
  name: "screensBlock",
  title: "Website screens",
  type: "object",
  description: "Real captures of the live site, shown in a browser frame. Never a rendered or invented page.",
  fields: [
    defineField({ name: "domain", type: "string", description: "Shown in the browser bar, e.g. clubmaru.co" }),
    defineField({ name: "images", type: "array", of: [defineArrayMember({ type: "richImage" })], validation: (rule) => rule.required().min(1) }),
  ],
  preview: { select: { title: "domain", media: "images.0" } },
});

export const videoBlock = defineType({
  name: "videoBlock",
  title: "Video",
  type: "object",
  fields: [
    defineField({ name: "src", title: "Video URL", type: "url", validation: (rule) => rule.required() }),
    defineField({ name: "poster", type: "richImage", description: "Required, so nothing autoplays into an empty frame.", validation: (rule) => rule.required() }),
    defineField({ name: "caption", type: "string" }),
  ],
  preview: { select: { title: "caption", media: "poster" } },
});

/** Every block an editor can add, in menu order. `stageBlock` nests this same list. */
export const blockTypeNames = [
  "mediaBlock",
  "mediaPairBlock",
  "statementBlock",
  "featureBlock",
  "stageBlock",
  "chapterBlock",
  "galleryBlock",
  "bentoBlock",
  "quoteBlock",
  "textBlock",
  "paletteBlock",
  "screensBlock",
  "videoBlock",
] as const;

export const blockMembers = blockTypeNames.map((name) => defineArrayMember({ type: name }));

export const stageBlock = defineType({
  name: "stageBlock",
  title: "Stage (full-width band)",
  type: "object",
  description: "A full-bleed band with its own background, wrapping a run of blocks.",
  fields: [
    defineField({
      name: "background",
      type: "string",
      description: "A hex colour, ideally sampled from the project's own artwork.",
      validation: (rule) => rule.required().regex(hex, { name: "hex colour" }),
    }),
    defineField({ name: "ink", title: "Text tone", type: "string", options: { list: ["light", "dark"], layout: "radio" }, validation: (rule) => rule.required() }),
    defineField({ name: "spacing", type: "string", options: { list: ["default", "tight", "none"], layout: "radio" }, initialValue: "default" }),
    defineField({ name: "blocks", type: "array", of: blockMembers }),
  ],
  preview: { select: { title: "background", subtitle: "ink" }, prepare: ({ title, subtitle }) => ({ title: `Stage ${title ?? ""}`, subtitle: `${subtitle ?? ""} text` }) },
});

export const blockTypes = [
  mediaBlock,
  mediaPairBlock,
  statementBlock,
  featureBlock,
  stageBlock,
  chapterBlock,
  galleryBlock,
  bentoBlock,
  quoteBlock,
  textBlock,
  paletteBlock,
  screensBlock,
  videoBlock,
];
