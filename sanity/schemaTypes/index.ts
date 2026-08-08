import type { SchemaTypeDefinition } from "sanity";

import { homePage } from "./homePage";
import { objectTypes } from "./objects";
import { sectionTypes } from "./sections";
import { siteSettings } from "./siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [
  homePage,
  siteSettings,
  ...sectionTypes,
  ...objectTypes,
];
