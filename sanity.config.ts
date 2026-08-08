"use client";

import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";

import { StudioLogo } from "./sanity/components/StudioLogo";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { locations } from "./sanity/presentation/resolve";
import { schemaTypes } from "./sanity/schemaTypes";
import { SINGLETON_TYPES, structure } from "./sanity/structure";
import { hostdTheme } from "./sanity/theme";

// Actions that make no sense for a singleton — the site would lose its content
// and the client would have no obvious way to get it back.
const DISABLED_SINGLETON_ACTIONS = new Set(["unpublish", "delete", "duplicate"]);

export default defineConfig({
  name: "hostd",
  title: "Hostd Website",
  basePath: "/studio",
  // Falls back so the app still builds before Sanity is set up; the /studio
  // route shows setup instructions instead of a broken Studio in that case.
  projectId: projectId ?? "missing-project-id",
  dataset,
  apiVersion,
  theme: hostdTheme,
  studio: { components: { logo: StudioLogo } },
  plugins: [
    // Listed first so it is the tab the client lands on: editing next to a live
    // preview is easier to understand than a bare form.
    presentationTool({
      title: "Edit & preview",
      previewUrl: {
        // A dedicated route rather than "/". It is gated behind draft mode and
        // renders the same component as the public page, which stays static.
        initial: "/preview",
        previewMode: { enable: "/api/draft-mode/enable" },
      },
      resolve: { locations },
    }),
    structureTool({ title: "All content", structure }),
  ],
  schema: {
    types: schemaTypes,
    // Keep singletons out of the global "Create new" menu.
    templates: (prev) => prev.filter((template) => !SINGLETON_TYPES.has(template.schemaType)),
  },
  document: {
    actions: (prev, { schemaType }) =>
      SINGLETON_TYPES.has(schemaType)
        ? prev.filter((action) => !action.action || !DISABLED_SINGLETON_ACTIONS.has(action.action))
        : prev,
  },
});
