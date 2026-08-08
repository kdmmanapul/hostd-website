// Hand-written types shared by the GROQ projections, the seed content, and the
// components. Keeping one definition means a projection that drifts from what
// the page renders is a compile error rather than a blank section.

export type IconName = "calendar" | "clock" | "palm" | "wallet" | "people" | "chart";

export type EditableImage = {
  asset: { _ref: string; _type: "reference" };
  alt?: string;
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
};

export type Heading = { line1: string; line2?: string | null; emphasis?: string | null };
export type Link = { label: string; href: string };
export type ProofPoint = { symbol?: string | null; text: string };
export type Feature = { icon: IconName; title: string; copy: string };
export type ModuleTab = { name: string; headline: string };
export type Department = { name: string; memberCount: number; percent: number };

export type HeroSection = {
  eyebrow: string;
  heading: Heading;
  lede: string;
  primaryCtaLabel: string;
  secondaryCta?: Link | null;
  productImage?: EditableImage | null;
  proofPoints?: ProofPoint[] | null;
};

export type ProblemSection = {
  kicker: string;
  heading: Heading;
  copy: string;
  chaosItems?: string[] | null;
  clarityLine: string;
};

export type PlatformSection = {
  kicker: string;
  heading: Heading;
  subcopy: string;
  features: Feature[];
  featureLinkLabel?: string | null;
};

export type StorySection = {
  kicker: string;
  heading: Heading;
  copy: string;
  quote: string;
  modules: ModuleTab[];
  departments?: Department[] | null;
};

export type NativeSection = {
  kicker: string;
  heading: Heading;
  copy: string;
  bullets?: string[] | null;
  coordinates?: string[] | null;
  image?: EditableImage | null;
};

export type CtaSection = {
  kicker: string;
  heading: Heading;
  copy: string;
  buttonLabel: string;
};

export type DemoFormSection = {
  kicker: string;
  heading: Heading;
  copy: string;
  nameLabel: string;
  namePlaceholder?: string | null;
  emailLabel: string;
  emailPlaceholder?: string | null;
  propertyLabel: string;
  propertyPlaceholder?: string | null;
  submitLabel: string;
  successHeading: Heading;
  successCopy: string;
  errorCopy: string;
};

export type HomePage = {
  hero: HeroSection;
  problem: ProblemSection;
  platform: PlatformSection;
  story: StorySection;
  native: NativeSection;
  cta: CtaSection;
  demoForm: DemoFormSection;
};

export type SiteSettings = {
  brandName: string;
  navLinks?: Link[] | null;
  demoButtonLabel: string;
  footerTagline: string;
  footerLinks?: Link[] | null;
  contactEmail: string;
  copyright: string;
  seoTitle: string;
  seoDescription: string;
  ogImage?: EditableImage | null;
};
