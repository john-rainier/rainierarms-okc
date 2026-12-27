"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";
import { loadLiveContentTool } from "./src/sanity/tools/loadLiveContent";

const SINGLETONS = new Set(["okcStoreSettings"]);

export default defineConfig({
  name: "rainier-arms-okc",
  title: "Rainier Arms OKC",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure,
    }),
    loadLiveContentTool(),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter((template) => !SINGLETONS.has(template.schemaType)),
  },
  document: {
    newDocumentOptions: (prev, { creationContext }) => {
      if (creationContext.type === "global") {
        return prev.filter((item) => !SINGLETONS.has(item.templateId));
      }
      return prev;
    },
    actions: (prev, { schemaType }) => {
      if (SINGLETONS.has(schemaType)) {
        return prev.filter(({ action }) => action !== "duplicate" && action !== "delete" && action !== "unpublish");
      }
      return prev;
    },
  },
});
