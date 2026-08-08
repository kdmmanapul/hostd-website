import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

import { SANITY_TAG } from "@/sanity/lib/tags";

// Sanity POSTs here whenever a document is published. revalidateTag is core
// Next.js, so this works the same on Render, Netlify, Vercel, or a plain VPS —
// nothing here is platform-specific.
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    console.error("[revalidate] SANITY_REVALIDATE_SECRET is not set");
    return NextResponse.json({ message: "Revalidation is not configured." }, { status: 500 });
  }

  try {
    const { isValidSignature, body } = await parseBody<{ _type?: string }>(request, secret);

    if (!isValidSignature) {
      return NextResponse.json({ message: "Invalid signature." }, { status: 401 });
    }
    if (!body?._type) {
      return NextResponse.json({ message: "Webhook payload is missing _type." }, { status: 400 });
    }

    // { expire: 0 } rather than "max": Next's docs call this out as the pattern
    // for third-party webhooks. "max" is stale-while-revalidate, which would
    // serve the old copy once more after the client hits Publish.
    revalidateTag(SANITY_TAG, { expire: 0 });
    return NextResponse.json({ revalidated: true, type: body._type, tag: SANITY_TAG, now: Date.now() });
  } catch (error) {
    console.error("[revalidate] failed:", error);
    return NextResponse.json({ message: "Revalidation failed." }, { status: 500 });
  }
}
