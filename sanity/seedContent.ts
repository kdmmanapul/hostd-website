import type { HomePage, SiteSettings } from "./lib/types";

// The site's original copy, kept verbatim. This is used twice:
//   1. scripts/seed.ts writes it into Sanity so the client opens the Studio to
//      real content rather than empty fields.
//   2. sanity/lib/content.ts falls back to it when Sanity is unconfigured or
//      unreachable, so the site never renders blank.
// Editing here does not change a live site that already has Sanity content.

export const homePageSeed: HomePage = {
  hero: {
    eyebrow: "THE HOSPITALITY OPERATING SYSTEM",
    heading: { line1: "Your hotel.", line2: "Hosted.", emphasis: "Hosted." },
    lede: "One place to run your people, payroll, and property — with less admin and a lot more clarity.",
    primaryCtaLabel: "See Hostd in action",
    secondaryCta: { label: "Explore the platform", href: "#platform" },
    proofPoints: [
      { symbol: "✓", text: "One platform, not six" },
      { symbol: "◇", text: "Operator-built" },
      { symbol: "⌖", text: "PH & SEA native" },
    ],
  },
  problem: {
    kicker: "HOSPITALITY IS HARD ENOUGH",
    heading: { line1: "Your systems shouldn’t", line2: "make it harder.", emphasis: "harder." },
    copy: "Schedules in spreadsheets. Timecards in another app. Leave requests in group chats. Payroll held together by one person who knows how it all works.",
    chaosItems: ["payroll_final_v8.xlsx", "“Who approved this leave?”", "3 missed punches", "Schedule changed again"],
    clarityLine: "Hostd brings the whole operation together.",
  },
  platform: {
    kicker: "ONE PLATFORM. EVERY SHIFT.",
    heading: { line1: "Everything your team needs", line2: "to run beautifully.", emphasis: "beautifully." },
    subcopy: "From the first clock-in to the final payroll run, every moving part stays connected.",
    featureLinkLabel: "Learn more",
    features: [
      {
        icon: "calendar",
        title: "Smarter scheduling",
        copy: "Build conflict-free rosters in minutes. Give every team member one clear view of shifts, swaps, and changes.",
      },
      {
        icon: "clock",
        title: "Time & attendance",
        copy: "Turn clock-ins into accurate timecards. Catch late arrivals, overtime, and missed punches before payroll day.",
      },
      {
        icon: "palm",
        title: "Leave management",
        copy: "Requests, approvals, and balances finally live in one place — visible to managers and employees alike.",
      },
      {
        icon: "wallet",
        title: "Payroll, connected",
        copy: "Move from approved hours to clean payroll outputs, with allowances, deductions, and service charge in the flow.",
      },
      {
        icon: "people",
        title: "Employee records",
        copy: "Keep contracts, roles, documents, and employment history organized across every property and department.",
      },
      {
        icon: "chart",
        title: "Operational clarity",
        copy: "See labor, attendance, and team trends at a glance — so decisions happen before small issues become expensive ones.",
      },
    ],
  },
  story: {
    kicker: "BUILT FROM THE FLOOR UP",
    heading: { line1: "Made by people who know", line2: "the real shift.", emphasis: "real shift." },
    copy: "Hostd wasn’t dreamed up in a boardroom. It was shaped around the realities of hospitality — split shifts, sudden absences, complex pay, and the hundred little decisions behind every smooth guest experience.",
    quote: "“Technology should disappear into the work — and leave your team more present for the guest.”",
    modules: [
      { name: "Schedule", headline: "A week that works." },
      { name: "Timecard", headline: "Every hour accounted for." },
      { name: "Leave", headline: "Time off, without the chase." },
      { name: "Payroll", headline: "Payroll without the puzzle." },
    ],
    departments: [
      { name: "Front Office", memberCount: 8, percent: 96 },
      { name: "Housekeeping", memberCount: 11, percent: 94 },
      { name: "Food & Beverage", memberCount: 14, percent: 92 },
    ],
  },
  native: {
    kicker: "PHILIPPINES & SEA NATIVE",
    heading: { line1: "Built for here.", line2: "Ready for everywhere.", emphasis: "Ready for everywhere." },
    copy: "Local compliance isn’t an afterthought. Hostd is designed around how hospitality teams in the Philippines actually hire, schedule, pay, and grow.",
    bullets: [
      "SSS, PhilHealth & Pag-IBIG ready",
      "BIR-conscious payroll workflows",
      "Local support, in your timezone",
      "Multi-property from day one",
    ],
    coordinates: ["14.5995° N", "120.9842° E"],
  },
  cta: {
    kicker: "A BETTER SHIFT STARTS HERE",
    heading: { line1: "Ready to run hospitality", line2: "with less friction?", emphasis: "less friction?" },
    copy: "See what changes when your entire operation finally speaks the same language.",
    buttonLabel: "Book your personal demo",
  },
  demoForm: {
    kicker: "PERSONAL PRODUCT TOUR",
    heading: { line1: "Let’s make your next shift smoother.", emphasis: "smoother." },
    copy: "Tell us a little about your operation and our team will be in touch.",
    nameLabel: "Your name",
    namePlaceholder: "Juan dela Cruz",
    emailLabel: "Work email",
    emailPlaceholder: "juan@hotel.com",
    propertyLabel: "Property name",
    propertyPlaceholder: "Your hotel or group",
    submitLabel: "Request my demo",
    successHeading: { line1: "We’ll be in touch." },
    successCopy: "Thanks for your interest in Hostd. Your operation is already looking a little smoother.",
    errorCopy: "Something went wrong sending your request. Please email us directly and we’ll pick it up from there.",
  },
};

export const siteSettingsSeed: SiteSettings = {
  brandName: "hostd",
  demoButtonLabel: "Book a demo",
  navLinks: [
    { label: "Platform", href: "#platform" },
    { label: "Why Hostd", href: "#why-hostd" },
    { label: "About", href: "#about" },
  ],
  footerTagline: "The platform behind better hospitality.",
  footerLinks: [
    { label: "Platform", href: "#platform" },
    { label: "Why Hostd", href: "#why-hostd" },
  ],
  contactEmail: "hello@hostd.ph",
  copyright: "© 2026 Hostd. Made in Manila.",
  seoTitle: "Hostd — Hospitality runs better here",
  seoDescription:
    "One operating system for hotel teams, timekeeping, payroll, and operations. Built for hospitality in the Philippines.",
};
