import { stegaClean } from "next-sanity";

// The wordmark is deliberately lowercase, but a screen reader announcing
// "hostd home" reads as a typo. Capitalise for accessible labels only.
//
// stegaClean because in preview mode every string carries invisible characters
// that encode which field it came from. Harmless when rendered as text, but they
// must be stripped from anything used as an attribute value or compared to a
// literal. On the public site stega is off and this is a no-op.
export function brandLabel(brandName: string) {
  const clean = stegaClean(brandName) ?? "";
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}
