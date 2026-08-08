import { defineField, defineType } from "sanity";

// Headings are written over one or two lines with one phrase set in italic
// orange, e.g. "Your systems shouldn't" / "make it harder." + "harder."
// The client types plain text and names the phrase to highlight; the component
// works out the markup. See app/components/heading-text.tsx.
export const heading = defineType({
  name: "heading",
  title: "Heading",
  type: "object",
  fields: [
    defineField({ name: "line1", title: "First line", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "line2",
      title: "Second line",
      type: "string",
      description: "Optional. Leave empty for a one-line heading.",
    }),
    defineField({
      name: "emphasis",
      title: "Highlighted phrase",
      type: "string",
      description: "Shown in italic orange. Must be typed exactly as it appears in one of the lines above.",
      validation: (rule) =>
        rule.custom((emphasis, context) => {
          if (!emphasis) return true;
          const parent = context.parent as { line1?: string; line2?: string } | undefined;
          const lines = `${parent?.line1 ?? ""}\n${parent?.line2 ?? ""}`;
          return lines.includes(emphasis) || "This phrase does not appear in either line, so nothing will be highlighted.";
        }),
    }),
  ],
  preview: {
    select: { line1: "line1", line2: "line2", emphasis: "emphasis" },
    prepare: ({ line1, line2, emphasis }) => ({
      title: [line1, line2].filter(Boolean).join(" "),
      subtitle: emphasis ? `Highlighted: ${emphasis}` : undefined,
    }),
  },
});

export const link = defineType({
  name: "link",
  title: "Link",
  type: "object",
  options: { columns: 2 },
  fields: [
    defineField({ name: "label", title: "Label", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "href",
      title: "Destination",
      type: "string",
      description: "A section anchor like #platform, a full URL, or mailto:someone@hostd.ph",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: "label", subtitle: "href" } },
});

export const proofPoint = defineType({
  name: "proofPoint",
  title: "Proof point",
  type: "object",
  options: { columns: 2 },
  fields: [
    defineField({ name: "symbol", title: "Symbol", type: "string", description: "A single character shown in the circle, e.g. ✓ ◇ ⌖" }),
    defineField({ name: "text", title: "Text", type: "string", validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "text", subtitle: "symbol" } },
});

// Icons are drawn in code, so the client picks from the set that exists.
export const ICON_OPTIONS = [
  { title: "Calendar", value: "calendar" },
  { title: "Clock", value: "clock" },
  { title: "Palm tree", value: "palm" },
  { title: "Wallet", value: "wallet" },
  { title: "People", value: "people" },
  { title: "Chart", value: "chart" },
] as const;

export const feature = defineType({
  name: "feature",
  title: "Feature",
  type: "object",
  fields: [
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      options: { list: [...ICON_OPTIONS] },
      initialValue: "calendar",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "copy", title: "Description", type: "text", rows: 3, validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "title", subtitle: "copy" } },
});

export const moduleTab = defineType({
  name: "moduleTab",
  title: "Module",
  type: "object",
  options: { columns: 2 },
  fields: [
    defineField({ name: "name", title: "Tab label", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "headline", title: "Headline shown when selected", type: "string", validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "name", subtitle: "headline" } },
});

export const department = defineType({
  name: "department",
  title: "Department",
  type: "object",
  options: { columns: 3 },
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "memberCount", title: "Team members", type: "number", validation: (rule) => rule.required().integer().min(0) }),
    defineField({ name: "percent", title: "Percentage", type: "number", validation: (rule) => rule.required().min(0).max(100) }),
  ],
  preview: {
    select: { name: "name", memberCount: "memberCount", percent: "percent" },
    prepare: ({ name, memberCount, percent }) => ({ title: name, subtitle: `${memberCount} team members · ${percent}%` }),
  },
});

export const editableImage = defineType({
  name: "editableImage",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description: "Describes the image for screen readers and search engines.",
      validation: (rule) => rule.required(),
    }),
  ],
});

export const objectTypes = [heading, link, proofPoint, feature, moduleTab, department, editableImage];
