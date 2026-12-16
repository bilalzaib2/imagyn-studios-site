"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { presentationTool } from "sanity/presentation";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";
import { resolve } from "./sanity/presentation";
import { singletonTypes, structure } from "./sanity/structure";

/**
 * Imagyn Studios content studio, embedded in the website at /studio-cms.
 * Phase 1 foundation: schemas only. The website still reads its content
 * from src/lib/case-studies.ts until content is migrated and approved.
 */
export default defineConfig({
  name: "imagyn-studios",
  title: "Imagyn Studios",
  basePath: "/studio-cms",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // Single-copy documents are not offered in the "New document" menu.
    templates: (templates) => templates.filter(({ schemaType }) => !(singletonTypes as readonly string[]).includes(schemaType)),
  },
  document: {
    actions: (input, context) =>
      (singletonTypes as readonly string[]).includes(context.schemaType)
        ? input.filter(({ action }) => action !== "duplicate" && action !== "delete")
        : input,
  },
  plugins: [
    structureTool({ structure }),
    // Draft preview: the site opens inside Studio, with unpublished changes shown, via a signed link.
    presentationTool({
      resolve,
      previewUrl: { previewMode: { enable: "/api/draft-mode/enable", disable: "/api/draft-mode/disable" } },
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
