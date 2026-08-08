import "server-only";

import { isSanityConfigured } from "../env";
import { homePageSeed, siteSettingsSeed } from "../seedContent";
import { client, getDraftClient } from "./client";
import { HOME_QUERY, SETTINGS_QUERY } from "./queries";
import { SANITY_TAG } from "./tags";
import type { HomePage, SiteSettings } from "./types";

// Belt and braces: if the webhook is never wired up or misfires, content is
// still at most an hour stale rather than frozen until the next deploy.
const FALLBACK_REVALIDATE_SECONDS = 3600;

async function fetchContent<T>(query: string): Promise<T | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch<T>(
      query,
      {},
      { next: { tags: [SANITY_TAG], revalidate: FALLBACK_REVALIDATE_SECONDS } },
    );
  } catch (error) {
    // A CMS outage should degrade to the built-in copy, not a 500.
    console.error("[sanity] content fetch failed, using built-in copy:", error);
    return null;
  }
}

export async function getHomePage(): Promise<HomePage> {
  const result = await fetchContent<HomePage>(HOME_QUERY);
  // Guard against a document that exists but has not been filled in yet —
  // a half-empty page is worse than the original copy.
  return result?.hero ? result : homePageSeed;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const result = await fetchContent<SiteSettings>(SETTINGS_QUERY);
  return result?.brandName ? result : siteSettingsSeed;
}

// --- Draft preview -------------------------------------------------------
// Used only by /preview, which is gated behind Next's draft mode. Uncached on
// purpose: the whole point is to reflect what the editor just typed. Errors are
// allowed to throw here rather than falling back silently — an editor needs to
// know their preview is broken, whereas a visitor just needs a working page.

async function fetchDraft<T>(query: string): Promise<T | null> {
  return getDraftClient().fetch<T>(query, {}, { cache: "no-store" });
}

export async function getHomePageDraft(): Promise<HomePage> {
  const result = await fetchDraft<HomePage>(HOME_QUERY);
  return result?.hero ? result : homePageSeed;
}

export async function getSiteSettingsDraft(): Promise<SiteSettings> {
  const result = await fetchDraft<SiteSettings>(SETTINGS_QUERY);
  return result?.brandName ? result : siteSettingsSeed;
}
