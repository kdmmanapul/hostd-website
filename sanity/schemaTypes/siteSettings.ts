import { CogIcon } from "@sanity/icons/Cog";
import { LinkIcon } from "@sanity/icons/Link";
import { MenuIcon } from "@sanity/icons/Menu";
import { SearchIcon } from "@sanity/icons/Search";
import { defineArrayMember, defineField, defineType } from "sanity";

// A singleton for everything that lives outside a single page section:
// the header, the footer, and what search engines and social cards show.
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "header", title: "Header", icon: MenuIcon, default: true },
    { name: "footer", title: "Footer", icon: LinkIcon },
    { name: "seo", title: "Search & sharing", icon: SearchIcon },
  ],
  fields: [
    defineField({
      name: "brandName",
      title: "Brand name",
      type: "string",
      description: "The wordmark next to the logo, in the header and footer.",
      group: "header",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "navLinks",
      title: "Navigation links",
      type: "array",
      of: [defineArrayMember({ type: "link" })],
      group: "header",
      validation: (rule) => rule.max(5),
    }),
    defineField({
      name: "demoButtonLabel",
      title: "Demo button label",
      type: "string",
      description: "The button in the top right. Opens the demo request form.",
      group: "header",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "footerTagline", title: "Footer tagline", type: "string", group: "footer", validation: (rule) => rule.required() }),
    defineField({
      name: "footerLinks",
      title: "Footer links",
      type: "array",
      of: [defineArrayMember({ type: "link" })],
      group: "footer",
    }),
    defineField({
      name: "contactEmail",
      title: "Contact email",
      type: "string",
      description: "Also where demo request notifications should be followed up from.",
      group: "footer",
      validation: (rule) => rule.required().email(),
    }),
    defineField({ name: "copyright", title: "Copyright line", type: "string", group: "footer", validation: (rule) => rule.required() }),
    defineField({
      name: "seoTitle",
      title: "Browser tab title",
      type: "string",
      group: "seo",
      validation: (rule) => rule.required().max(70).warning("Titles over 70 characters get cut off in search results."),
    }),
    defineField({
      name: "seoDescription",
      title: "Search description",
      type: "text",
      rows: 3,
      group: "seo",
      validation: (rule) => rule.required().max(160).warning("Descriptions over 160 characters get cut off in search results."),
    }),
    defineField({
      name: "ogImage",
      title: "Social sharing image",
      type: "editableImage",
      description: "Shown when the site is shared on Facebook, LinkedIn, or X. 1200 × 630 works best.",
      group: "seo",
    }),
  ],
  preview: {
    select: { subtitle: "seoTitle" },
    prepare: ({ subtitle }) => ({ title: "Site Settings", subtitle }),
  },
});
