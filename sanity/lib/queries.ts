import { defineQuery } from "next-sanity";

// Both documents are singletons, so [0] is the whole story. Sections are pulled
// wholesale rather than field-by-field: the schema is the contract, and a
// projection listing every field would silently drop any field added later.

export const HOME_QUERY = defineQuery(`
  *[_type == "homePage"][0]{
    hero, problem, platform, story, native, cta, demoForm
  }
`);

export const SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings"][0]{
    brandName, navLinks, demoButtonLabel,
    footerTagline, footerLinks, contactEmail, copyright,
    seoTitle, seoDescription, ogImage
  }
`);
