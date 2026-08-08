import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "../env";

// Read-only, unauthenticated. The dataset is public, so no token is involved —
// and no token should ever be added here, since this runs in a client bundle
// context as well as on the server.
export const client = createClient({
  projectId: projectId ?? "missing-project-id",
  dataset,
  apiVersion,
  useCdn: true,
  // Never serve unpublished drafts to visitors.
  perspective: "published",
});

/**
 * The client behind /preview. Three differences from the one above:
 *
 *  - `perspective: "drafts"` so the editor sees unpublished work
 *  - a Viewer token, since drafts are not public even in a public dataset
 *  - stega encoding, which hides the document id and field path inside each
 *    string as invisible characters. That is what lets the Presentation tool
 *    turn a click on the rendered page into "edit this field".
 *
 * Never use this for the public site: stega would ship those invisible
 * characters to visitors and into search results.
 */
export function getDraftClient() {
  const token = process.env.SANITY_API_READ_TOKEN;
  if (!token) {
    throw new Error(
      "SANITY_API_READ_TOKEN is not set, so draft previews cannot be loaded. See README.md → Live preview.",
    );
  }
  return client.withConfig({
    token,
    perspective: "drafts",
    useCdn: false,
    stega: { enabled: true, studioUrl: "/studio" },
  });
}
