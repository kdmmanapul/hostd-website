import { stegaClean } from "next-sanity";

import type { Heading } from "@/sanity/lib/types";

// Headings are stored as one or two plain lines plus the phrase to highlight.
// The phrase is wrapped in <em> wherever it first occurs, which is what the
// stylesheet italicises and colours. If it is not found, the text still renders
// — a mistyped phrase costs the highlight, never the heading.
//
// In preview mode the strings carry trailing invisible stega characters. The
// needle is cleaned before searching while the haystack is left encoded, so the
// match still succeeds and the heading keeps its click-to-edit overlay.
function emphasize(text: string, emphasis: string) {
  const needle = stegaClean(emphasis) ?? emphasis;
  const index = text.indexOf(needle);
  if (index === -1) return null;
  return (
    <>
      {text.slice(0, index)}
      {/* The encoded value, so the highlighted phrase is clickable in preview.
          It renders the same characters as the cleaned needle. */}
      <em>{emphasis}</em>
      {text.slice(index + needle.length)}
    </>
  );
}

export function HeadingText({ value }: { value: Heading }) {
  const { line1, line2, emphasis } = value;
  const first = emphasis ? emphasize(line1, emphasis) : null;
  // Only highlight once, so a phrase appearing in both lines does not duplicate.
  const second = line2 && emphasis && !first ? emphasize(line2, emphasis) : null;

  return (
    <>
      {first ?? line1}
      {line2 ? (
        <>
          <br />
          {second ?? line2}
        </>
      ) : null}
    </>
  );
}
