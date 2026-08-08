import { NextStudio } from "next-sanity/studio";

import config from "@/sanity.config";
import { isSanityConfigured } from "@/sanity/env";

// The Studio is a client-side app; there is nothing per-request to render.
export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!isSanityConfigured) return <SetupNotice />;
  return <NextStudio config={config} />;
}

// Shown instead of a Studio that would only fail to authenticate. This is a
// developer-facing screen — the client will never see it once deployed.
function SetupNotice() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", lineHeight: 1.6, maxWidth: 640, margin: "12vh auto", padding: "0 24px" }}>
      <h1 style={{ fontSize: 24, marginBottom: 8 }}>Sanity is not configured yet</h1>
      <p style={{ color: "#555" }}>
        Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and <code>NEXT_PUBLIC_SANITY_DATASET</code>, then restart the
        server. Copy <code>.env.example</code> to <code>.env.local</code> to get started — the full walkthrough is in{" "}
        <code>README.md</code>.
      </p>
      <p style={{ color: "#555" }}>Until then the site renders its built-in copy, so nothing is broken.</p>
    </div>
  );
}
