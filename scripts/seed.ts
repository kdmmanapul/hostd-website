/**
 * Fills a fresh Sanity dataset with the site's original copy.
 *
 *   npm run seed            create the documents only if they do not exist
 *   npm run seed -- --force overwrite whatever is there
 *
 * Run this once after creating the Sanity project. Without it the Studio opens
 * to empty fields — the deployed site still works, because it falls back to the
 * same copy in sanity/seedContent.ts, but the client cannot edit anything.
 */
import { randomUUID } from "node:crypto";

import { createClient } from "@sanity/client";

import { apiVersion, dataset, projectId } from "../sanity/env";
import { homePageSeed, siteSettingsSeed } from "../sanity/seedContent";

const token = process.env.SANITY_API_WRITE_TOKEN;
const force = process.argv.includes("--force");

if (!projectId) {
  console.error("NEXT_PUBLIC_SANITY_PROJECT_ID is not set. Copy .env.example to .env.local first.");
  process.exit(1);
}
if (!token) {
  console.error(
    "SANITY_API_WRITE_TOKEN is not set. Create an Editor token at sanity.io/manage → API → Tokens.",
  );
  process.exit(1);
}

const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });

/**
 * Sanity identifies list items by a `_key`, not by position — that is how it
 * tracks reordering and concurrent edits. Objects written through the API
 * without one show up in the Studio as "Missing keys" and the whole list
 * becomes read-only, so this walks the seed data and adds them.
 *
 * Arrays of plain strings (the checklist, the scattered notes) need no keys.
 */
function withArrayKeys<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) =>
      item !== null && typeof item === "object"
        ? { _key: randomUUID().replace(/-/g, "").slice(0, 12), ...withArrayKeys(item) }
        : item,
    ) as T;
  }
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, child]) => [key, withArrayKeys(child)]),
    ) as T;
  }
  return value;
}

// These IDs are what sanity/structure.ts opens, which is what makes the
// documents behave as singletons. Typed loosely so the two differently-shaped
// documents share one array.
const documents: Array<{ _id: string; _type: string } & Record<string, unknown>> = [
  { _id: "homePage", _type: "homePage", ...withArrayKeys(homePageSeed) },
  { _id: "siteSettings", _type: "siteSettings", ...withArrayKeys(siteSettingsSeed) },
];

async function seed() {
  console.log(`Seeding project ${projectId}, dataset "${dataset}"${force ? " (overwriting)" : ""}…`);

  for (const document of documents) {
    if (force) {
      await client.createOrReplace(document);
      console.log(`  ✓ ${document._id} replaced`);
    } else {
      const existing = await client.getDocument(document._id);
      if (existing) {
        console.log(`  – ${document._id} already exists, left untouched (use --force to overwrite)`);
        continue;
      }
      await client.create(document);
      console.log(`  ✓ ${document._id} created`);
    }
  }

  console.log("\nDone. Open /studio to edit, and remember to hit Publish.");
}

seed().catch((error) => {
  console.error("\nSeeding failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
