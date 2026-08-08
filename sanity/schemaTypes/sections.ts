import { defineArrayMember, defineField, defineType } from "sanity";

// Every section is a separate object type so the Studio can show one tab per
// section of the page, and so GROQ projections stay readable.

const CSS_ART_NOTE = "Optional. Leave empty to keep the built-in illustration.";

export const heroSection = defineType({
  name: "heroSection",
  title: "Hero",
  type: "object",
  options: { collapsible: false },
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "heading", title: "Heading", type: "heading", validation: (rule) => rule.required() }),
    defineField({ name: "lede", title: "Intro paragraph", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({
      name: "primaryCtaLabel",
      title: "Primary button label",
      type: "string",
      description: "Opens the demo request form.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "secondaryCta", title: "Secondary link", type: "link" }),
    defineField({ name: "productImage", title: "Product screenshot", type: "editableImage", description: CSS_ART_NOTE }),
    defineField({
      name: "proofPoints",
      title: "Proof points",
      type: "array",
      of: [defineArrayMember({ type: "proofPoint" })],
      validation: (rule) => rule.max(3),
    }),
  ],
});

export const problemSection = defineType({
  name: "problemSection",
  title: "The problem",
  type: "object",
  options: { collapsible: false },
  fields: [
    defineField({ name: "kicker", title: "Kicker", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "heading", title: "Heading", type: "heading", validation: (rule) => rule.required() }),
    defineField({ name: "copy", title: "Paragraph", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({
      name: "chaosItems",
      title: "Scattered notes",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "The tilted cards. Exactly four look best; the fourth is hidden on mobile.",
      validation: (rule) => rule.max(4),
    }),
    defineField({ name: "clarityLine", title: "Closing line", type: "string", validation: (rule) => rule.required() }),
  ],
});

export const platformSection = defineType({
  name: "platformSection",
  title: "Platform",
  type: "object",
  options: { collapsible: false },
  fields: [
    defineField({ name: "kicker", title: "Kicker", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "heading", title: "Heading", type: "heading", validation: (rule) => rule.required() }),
    defineField({ name: "subcopy", title: "Supporting paragraph", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({
      name: "features",
      title: "Features",
      type: "array",
      of: [defineArrayMember({ type: "feature" })],
      description: "Numbered automatically in the order listed. Multiples of three fill the grid evenly.",
      validation: (rule) => rule.min(1),
    }),
    defineField({ name: "featureLinkLabel", title: "Feature link label", type: "string", initialValue: "Learn more" }),
  ],
});

export const storySection = defineType({
  name: "storySection",
  title: "Story",
  type: "object",
  options: { collapsible: false },
  fields: [
    defineField({ name: "kicker", title: "Kicker", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "heading", title: "Heading", type: "heading", validation: (rule) => rule.required() }),
    defineField({ name: "copy", title: "Paragraph", type: "text", rows: 4, validation: (rule) => rule.required() }),
    defineField({ name: "quote", title: "Pull quote", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({
      name: "modules",
      title: "Module tabs",
      type: "array",
      of: [defineArrayMember({ type: "moduleTab" })],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: "departments",
      title: "Departments",
      type: "array",
      of: [defineArrayMember({ type: "department" })],
      description: "Sample data shown inside the module preview.",
      validation: (rule) => rule.max(4),
    }),
  ],
});

export const nativeSection = defineType({
  name: "nativeSection",
  title: "Philippines & SEA",
  type: "object",
  options: { collapsible: false },
  fields: [
    defineField({ name: "kicker", title: "Kicker", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "heading", title: "Heading", type: "heading", validation: (rule) => rule.required() }),
    defineField({ name: "copy", title: "Paragraph", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({
      name: "bullets",
      title: "Checklist",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "Shown in two columns, so an even number looks best.",
    }),
    defineField({
      name: "coordinates",
      title: "Coordinates",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "One line each, e.g. 14.5995° N then 120.9842° E.",
      validation: (rule) => rule.max(3),
    }),
    defineField({ name: "image", title: "Section image", type: "editableImage", description: CSS_ART_NOTE }),
  ],
});

export const ctaSection = defineType({
  name: "ctaSection",
  title: "Closing call to action",
  type: "object",
  options: { collapsible: false },
  fields: [
    defineField({ name: "kicker", title: "Kicker", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "heading", title: "Heading", type: "heading", validation: (rule) => rule.required() }),
    defineField({ name: "copy", title: "Paragraph", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({ name: "buttonLabel", title: "Button label", type: "string", validation: (rule) => rule.required() }),
  ],
});

export const demoFormSection = defineType({
  name: "demoFormSection",
  title: "Demo request form",
  type: "object",
  options: { collapsible: false },
  fieldsets: [
    { name: "fields", title: "Form fields", options: { collapsible: true, collapsed: true, columns: 2 } },
    { name: "success", title: "After submitting", options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    defineField({ name: "kicker", title: "Kicker", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "heading", title: "Heading", type: "heading", validation: (rule) => rule.required() }),
    defineField({ name: "copy", title: "Paragraph", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({ name: "nameLabel", title: "Name label", type: "string", fieldset: "fields", validation: (rule) => rule.required() }),
    defineField({ name: "namePlaceholder", title: "Name placeholder", type: "string", fieldset: "fields" }),
    defineField({ name: "emailLabel", title: "Email label", type: "string", fieldset: "fields", validation: (rule) => rule.required() }),
    defineField({ name: "emailPlaceholder", title: "Email placeholder", type: "string", fieldset: "fields" }),
    defineField({ name: "propertyLabel", title: "Property label", type: "string", fieldset: "fields", validation: (rule) => rule.required() }),
    defineField({ name: "propertyPlaceholder", title: "Property placeholder", type: "string", fieldset: "fields" }),
    defineField({ name: "submitLabel", title: "Submit button label", type: "string", fieldset: "fields", validation: (rule) => rule.required() }),
    defineField({ name: "successHeading", title: "Thank-you heading", type: "heading", fieldset: "success", validation: (rule) => rule.required() }),
    defineField({ name: "successCopy", title: "Thank-you paragraph", type: "text", rows: 2, fieldset: "success", validation: (rule) => rule.required() }),
    defineField({
      name: "errorCopy",
      title: "Error message",
      type: "string",
      fieldset: "success",
      description: "Shown if the request could not be sent.",
      validation: (rule) => rule.required(),
    }),
  ],
});

export const sectionTypes = [
  heroSection,
  problemSection,
  platformSection,
  storySection,
  nativeSection,
  ctaSection,
  demoFormSection,
];
