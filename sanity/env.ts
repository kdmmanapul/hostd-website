// Read at module scope so both the site and the Studio see the same values.
// Deliberately non-throwing: the site falls back to its built-in copy when
// Sanity is not configured yet (see sanity/lib/content.ts), so a fresh clone
// still builds and runs. The Studio route asserts these separately.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

// Pinned so a future API release cannot change query behaviour underneath us.
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-08-08";

export const isSanityConfigured = Boolean(projectId);

export function requireProjectId(): string {
  if (!projectId) {
    throw new Error(
      "NEXT_PUBLIC_SANITY_PROJECT_ID is not set. Copy .env.example to .env.local and fill it in — see README.md.",
    );
  }
  return projectId;
}
