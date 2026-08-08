import { stegaClean } from "next-sanity";

// In preview mode Sanity hides field metadata inside every string as invisible
// characters. That is fine in visible text, but an href or a mailto: carrying
// them is a broken link. Anything destined for an attribute goes through here.
// On the public site stega is disabled, so this returns the string unchanged.
export function cleanAttr(value: string | null | undefined) {
  return stegaClean(value ?? "") ?? "";
}
