import { defineLocations } from "sanity/presentation";

// Tells the Presentation tool which page each document affects, so the
// "Used on 1 page" panel in the editor points somewhere real. There is only one
// page here, but both documents drive it.
export const locations = {
  homePage: defineLocations({
    message: "This document is the homepage.",
    tone: "positive",
    locations: [{ title: "Homepage", href: "/preview" }],
  }),
  siteSettings: defineLocations({
    message: "These settings appear in the header and footer of every page.",
    tone: "positive",
    locations: [{ title: "Homepage", href: "/preview" }],
  }),
};
