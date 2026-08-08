import { draftMode } from "next/headers";
import { notFound } from "next/navigation";

import { HomePageView } from "@/components/home-page";
import { PreviewTools } from "@/components/preview-tools";
import { getHomePageDraft, getSiteSettingsDraft } from "@/sanity/lib/content";

// What the Presentation tool loads in its preview pane. Reads drafts, so it must
// never be cached or prerendered.
export const dynamic = "force-dynamic";

export const metadata = { robots: { index: false, follow: false } };

export default async function PreviewPage() {
  // Checked before the draft-mode gate on purpose. Without the token the enable
  // route cannot run, so draft mode never turns on and this page would 404 —
  // which reaches the editor as "unable to connect to visual editing" rather
  // than the one line of setup that is actually missing. This notice carries no
  // content, so showing it before the gate leaks nothing.
  if (!process.env.SANITY_API_READ_TOKEN) return <PreviewSetupNotice />;

  // Draft mode is the access control here: the cookie can only be set through
  // /api/draft-mode/enable, which Sanity signs. Without it this route does not
  // exist, so drafts never leak.
  const { isEnabled } = await draftMode();
  if (!isEnabled) notFound();

  const [home, settings] = await Promise.all([getHomePageDraft(), getSiteSettingsDraft()]);

  return (
    <>
      <HomePageView home={home} settings={settings} />
      <PreviewTools />
    </>
  );
}

function PreviewSetupNotice() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", lineHeight: 1.6, maxWidth: 560, margin: "10vh auto", padding: "0 24px" }}>
      <h1 style={{ fontSize: 22, marginBottom: 8 }}>Preview needs one more setting</h1>
      <p style={{ color: "#555" }}>
        Add <code>SANITY_API_READ_TOKEN</code> to your environment — a <strong>Viewer</strong> token from
        sanity.io/manage → API → Tokens — then restart the server.
      </p>
      <p style={{ color: "#555" }}>
        Also tick <strong>Allow credentials</strong> on your CORS origin, or this pane will stay blank.
      </p>
      <p style={{ color: "#555" }}>
        The live site is unaffected — only this preview pane needs the token.
      </p>
    </div>
  );
}
