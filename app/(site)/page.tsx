import { HomePageView } from "@/components/home-page";
import { getHomePage, getSiteSettings } from "@/sanity/lib/content";

// The public page. Deliberately free of draftMode() and cookies() so it stays
// statically prerendered — the editor's preview lives at /preview instead.
export default async function Home() {
  const [home, settings] = await Promise.all([getHomePage(), getSiteSettings()]);
  return <HomePageView home={home} settings={settings} />;
}
