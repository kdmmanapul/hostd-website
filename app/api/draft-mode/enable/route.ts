import { defineEnableDraftMode } from "next-sanity/draft-mode";

import { client } from "@/sanity/lib/client";

// Called by the Presentation tool. Sanity signs the request, and this handler
// verifies it before setting the draft-mode cookie that unlocks /preview.
const { GET: enableDraftMode } = defineEnableDraftMode({
  client: client.withConfig({ token: process.env.SANITY_API_READ_TOKEN }),
});

export async function GET(request: Request) {
  // Without the token the signature cannot be verified, and the default failure
  // is opaque from inside the Studio's iframe. Say what is missing instead.
  if (!process.env.SANITY_API_READ_TOKEN) {
    return new Response(
      "SANITY_API_READ_TOKEN is not set, so preview cannot be enabled. Add a Viewer token from sanity.io/manage → API → Tokens and restart the server.",
      { status: 500, headers: { "Content-Type": "text/plain" } },
    );
  }
  return enableDraftMode(request);
}
