import { BlockContentIcon } from "@sanity/icons/BlockContent";
import { ComponentIcon } from "@sanity/icons/Component";
import { EarthGlobeIcon } from "@sanity/icons/EarthGlobe";
import { EnvelopeIcon } from "@sanity/icons/Envelope";
import { HomeIcon } from "@sanity/icons/Home";
import { RocketIcon } from "@sanity/icons/Rocket";
import { StarIcon } from "@sanity/icons/Star";
import { TagIcon } from "@sanity/icons/Tag";
import { defineField, defineType } from "sanity";

// A singleton. One tab per section of the page, in the order they appear when
// scrolling, so the tab strip reads like the site itself.
export const homePage = defineType({
  name: "homePage",
  title: "Homepage",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "hero", title: "Hero", icon: RocketIcon, default: true },
    { name: "problem", title: "The problem", icon: TagIcon },
    { name: "platform", title: "Platform", icon: ComponentIcon },
    { name: "story", title: "Story", icon: BlockContentIcon },
    { name: "native", title: "Philippines", icon: EarthGlobeIcon },
    { name: "cta", title: "Call to action", icon: StarIcon },
    { name: "demoForm", title: "Demo form", icon: EnvelopeIcon },
  ],
  fields: [
    defineField({ name: "hero", title: "Hero", type: "heroSection", group: "hero", validation: (rule) => rule.required() }),
    defineField({ name: "problem", title: "The problem", type: "problemSection", group: "problem", validation: (rule) => rule.required() }),
    defineField({ name: "platform", title: "Platform", type: "platformSection", group: "platform", validation: (rule) => rule.required() }),
    defineField({ name: "story", title: "Story", type: "storySection", group: "story", validation: (rule) => rule.required() }),
    defineField({ name: "native", title: "Philippines & SEA", type: "nativeSection", group: "native", validation: (rule) => rule.required() }),
    defineField({ name: "cta", title: "Call to action", type: "ctaSection", group: "cta", validation: (rule) => rule.required() }),
    defineField({ name: "demoForm", title: "Demo request form", type: "demoFormSection", group: "demoForm", validation: (rule) => rule.required() }),
  ],
  preview: {
    select: { line1: "hero.heading.line1", line2: "hero.heading.line2" },
    prepare: ({ line1, line2 }) => ({
      title: "Homepage",
      subtitle: [line1, line2].filter(Boolean).join(" "),
    }),
  },
});
