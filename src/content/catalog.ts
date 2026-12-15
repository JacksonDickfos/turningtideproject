export type BaseCatalogItem = {
  /** Stable id used for card targeting/styling (e.g. dp-1, c-2, fr-3) */
  id: string;
  /** URL slug for the detail page */
  slug: string;
  title: string;
  subtitle?: string;
  /** Short card description (optional; empty string hides on cards) */
  description: string;
  /** Longer description for detail pages (optional) */
  longDescription?: string;
  imageSrc?: string;
  imageAlt?: string;
  status?: "available" | "coming_soon";
};

export type DigitalProductItem = BaseCatalogItem & {
  type: "digital_product";
  /** Checkout or funnel URL */
  stripeUrl?: string;
  /** Primary purchase button label on the product page */
  purchaseCtaLabel?: string;
  priceLabel?: string;
  sidebarTitle?: string;
  sidebarSubtitle?: string;
  sidebarNote?: string;
  /** Image gallery for the product page */
  gallery?: { src: string; alt?: string }[];
};

export type CourseItem = BaseCatalogItem & {
  type: "course";
  introVideoUrl?: string;
  modules?: { title: string; bullets?: string[] }[];
  /** External funnel for homepage / listing “Learn more” CTA */
  learnMoreUrl?: string;
  learnMoreLabel?: string;
};

export type FreeResourceItem = BaseCatalogItem & {
  type: "free_resource";
  /** Where the PDF will be delivered from (email flow is implemented separately) */
  pdfUrl?: string;
  gallery?: { src: string; alt?: string }[];
  /** Download panel (hero copy above the signup form) */
  signupHeading: string;
  signupShortDescription: string;
  signupCtaLabel: string;
  signupDisclosureNote: string;
  /** External funnel/checkout; when set, signup panel is copy + link button only */
  signupDownloadUrl?: string;
};

export const digitalProducts: DigitalProductItem[] = [
  {
    type: "digital_product",
    id: "dp-1",
    slug: "the-care-companion",
    title: "The Care Companion",
    description:
      "Your Ultimate Caregiving Organiser. An essential all-in-one guide to comprehensive care.",
    imageSrc: "/images/carecompanion6.png",
    imageAlt: "The Care Companion",
    status: "available",
    stripeUrl: "https://go.turningtidesproject.com/care-companion",
    purchaseCtaLabel: "Get The Care Companion",
    priceLabel: "$49.95 AUD",
    sidebarTitle: "The Care Companion — Your Ultimate Caregiving Organiser.",
    sidebarSubtitle:
      "An all-in-one digital tool to keep important information, appointments, and care details in one place.",
    sidebarNote: "Created to reduce overwhelm and help caring feel more manageable.",
    gallery: [
      { src: "/images/carecompanion6.png", alt: "The Care Companion" },
      { src: "/images/CC 1 The Care Companion.png", alt: "The Care Companion" },
      {
        src: "/images/CC 2 What The Care Companion helps you do.png",
        alt: "What The Care Companion helps you do",
      },
      { src: "/images/CC 3 Who it_s for.png", alt: "Who it's for" },
      {
        src: "/images/CC 4 Why this isn_t just another organiser.png",
        alt: "Why this isn't just another organiser",
      },
      { src: "/images/CC 5 What_s inside.png", alt: "What's inside" },
      {
        src: "/images/CC 6 How carers use The Care Companion.png",
        alt: "How carers use The Care Companion",
      },
      {
        src: "/images/CC 7 What carers tell us they gain.png",
        alt: "What carers tell us they gain",
      },
      { src: "/images/CC 8 Format.png", alt: "Format" },
      { src: "/images/CC 9 Personal Use & Printing.png", alt: "Personal use and printing" },
      {
        src: "/images/CC 10 Your all-in-one guide to comprehensive care.png",
        alt: "Your all-in-one guide to comprehensive care",
      },
    ],
  },
  {
    type: "digital_product",
    id: "dp-2",
    slug: "residential-aged-care-inspection-guide",
    title: "The C.A.R.E. Framework",
    subtitle:
      "A practical guide to visiting and choosing residential aged care for a loved one. What to look for, what to ask, and how to choose with confidence.",
    description: "",
    imageSrc: "/images/The C.A.R.E. Framework - Website hero Image.jpg",
    imageAlt: "The C.A.R.E. Framework",
    status: "available",
    stripeUrl: "https://go.turningtidesproject.com/care-framework",
    purchaseCtaLabel: "Get The C.A.R.E. Framework",
    priceLabel: "$49.95 AUD",
    sidebarTitle: "The C.A.R.E. Framework",
    sidebarSubtitle:
      "A practical guide to visiting and choosing residential aged care for a loved one. What to look for, what to ask, and how to choose with confidence.",
    gallery: [
      {
        src: "/images/The C.A.R.E. Framework - Website hero Image.jpg",
        alt: "The C.A.R.E. Framework",
      },
      { src: "/images/CF 1 The C.A.R.E. Framework.jpg", alt: "The C.A.R.E. Framework" },
      { src: "/images/CF 2 The C.A.R.E. Framework.jpg", alt: "The C.A.R.E. Framework" },
      { src: "/images/CF 3 The C.A.R.E. Framework.jpg", alt: "The C.A.R.E. Framework" },
      {
        src: "/images/CF 4 What The C.A.R.E. Framework helps you do.jpg",
        alt: "What The C.A.R.E. Framework helps you do",
      },
      { src: "/images/CF 5 Who it_s for.jpg", alt: "Who it's for" },
      {
        src: "/images/CF 6 More than just a checklist.jpg",
        alt: "More than just a checklist",
      },
      { src: "/images/CF 7 What_s inside.jpg", alt: "What's inside" },
      {
        src: "/images/CF 8 How families use The C.A.R.E. Framework.jpg",
        alt: "How families use The C.A.R.E. Framework",
      },
      {
        src: "/images/CF 9 What carers tell us they gain.jpg",
        alt: "What carers tell us they gain",
      },
      { src: "/images/CF 10 Format.jpg", alt: "Format" },
      { src: "/images/CF 11 Personal Use & Printing.jpg", alt: "Personal use and printing" },
      {
        src: "/images/CF 12 A practical guide for choosing residential aged care with clariety.jpg",
        alt: "A practical guide for choosing residential aged care with clarity",
      },
    ],
  },
  {
    type: "digital_product",
    id: "dp-3",
    slug: "digital-product-3",
    title: "Digital Product 3",
    description: "Visual + copy coming soon.",
    status: "coming_soon",
    stripeUrl: "", // TODO: add Stripe link
  },
];

export const courses: CourseItem[] = [
  {
    type: "course",
    id: "c-1",
    slug: "clear-the-chaos",
    title: "Getting Organised for Carers",
    subtitle: "Practical ways to save time and make everyday life easier",
    description:
      "Simple, practical strategies to help you stay organised, save time and manage everyday responsibilities more easily. From useful systems, and planning ahead, to small habits that make a real difference.",
    imageSrc: "/images/clearthechaos.png",
    imageAlt: "Getting Organised for Carers",
    status: "available",
    learnMoreUrl: "https://go.turningtidesproject.com/getting-organised-for-carers",
    learnMoreLabel: "Learn more",
    introVideoUrl: "", // TODO: add hosted video URL
    modules: [
      { title: "Module 1: Getting the mental load out of your head" },
      { title: "Module 2: Simple systems that stick" },
      { title: "Module 3: Maintenance (without overwhelm)" },
    ],
  },
  {
    type: "course",
    id: "c-2",
    slug: "reclaiming-you",
    title: "Self-Care for Carers",
    subtitle: "Reclaiming You",
    description:
      "A realistic approach to prioritising your health and wellbeing, making more time for yourself and reconnecting with the parts of your life that caring has pushed aside.",
    imageSrc: "/images/reclaimingyou.png",
    imageAlt: "Self-Care for Carers",
    status: "available",
    learnMoreUrl: "https://go.turningtidesproject.com/self-care-for-carers",
    learnMoreLabel: "Learn more",
    introVideoUrl: "", // TODO: add hosted video URL
    modules: [
      { title: "Module 1: What self-care actually means for carers" },
      { title: "Module 2: Protecting your energy" },
      { title: "Module 3: Reconnecting with yourself" },
    ],
  },
  {
    type: "course",
    id: "c-3",
    slug: "protect-your-energy",
    title: "Setting Boundaries for Carers",
    subtitle: "Finding balance without guilt, resentment or frustration",
    description:
      "Practical strategies to help you set and maintain boundaries, protect your time and manage caring responsibilities without feeling guilty for having needs of your own.",
    imageSrc: "/images/protectyourenergy.png",
    imageAlt: "Setting Boundaries for Carers",
    status: "available",
    learnMoreUrl: "https://go.turningtidesproject.com/setting-boundaries-for-carers",
    learnMoreLabel: "Learn more",
    introVideoUrl: "", // TODO: add hosted video URL
    modules: [
      { title: "Module 1: Boundaries basics" },
      { title: "Module 2: Scripts for hard conversations" },
      { title: "Module 3: Holding boundaries kindly" },
    ],
  },
];

export const freeResources: FreeResourceItem[] = [
  {
    type: "free_resource",
    id: "fr-3",
    slug: "free-resource-3",
    title: "When It's Time",
    subtitle: "Navigating the move into care for someone you love.",
    description: "",
    imageSrc: "/images/whenitstime.png",
    imageAlt: "When It's Time",
    status: "available",
    pdfUrl: "", // TODO: set actual PDF URL
    gallery: [
      { src: "/images/WIT 1 Front Cover.jpg", alt: "Front cover" },
      {
        src: "/images/WIT 2 When something is changing.jpg",
        alt: "When something is changing",
      },
      { src: "/images/WIT 3 What it helps with.jpg", alt: "What it helps with" },
      { src: "/images/WIT 4 What this is.jpg", alt: "What this is" },
      { src: "/images/WIT 5 Why carers use it.jpg", alt: "Why carers use it" },
      { src: "/images/WIT 6 How to use it.jpg", alt: "How to use it" },
      {
        src: "/images/WIT 7 What you_ll walk away with.jpg",
        alt: "What you'll walk away with",
      },
      {
        src: "/images/WIT 8 Instant Download - Digital PDF.jpg",
        alt: "Instant download — digital PDF",
      },
      { src: "/images/WIT 9 When Its Time.jpg", alt: "When it's time" },
    ],
    signupHeading: "Support for a big, emotional decision",
    signupShortDescription:
      "A practical, compassionate guide to help you navigate the move into care — whether the decision is yours, shared with family, or being made by someone you love.",
    signupCtaLabel: "Download When It's Time",
    signupDownloadUrl: "https://go.turningtidesproject.com/when-its-time",
    signupDisclosureNote: "",
  },
  {
    type: "free_resource",
    id: "fr-1",
    slug: "the-brain-dump",
    title: "The Brain Dump",
    subtitle: "Brain won't switch off. Mentally overloaded? Start here.",
    description: "",
    imageSrc: "/images/braindump.png",
    imageAlt: "The Brain Dump",
    status: "available",
    pdfUrl: "", // TODO: set actual PDF URL
    gallery: [
      { src: "/images/BD 1 Front Cover.jpg", alt: "Front cover" },
      {
        src: "/images/BD 2 When your head feels full.jpg",
        alt: "When something is changing",
      },
      { src: "/images/BD 3 What it helps with.jpg", alt: "What it helps with" },
      { src: "/images/BD 4 What this is.jpg", alt: "What this is" },
      { src: "/images/BD 5 Why carers use it.jpg", alt: "Why carers use it" },
      { src: "/images/BD 6 How to use it.jpg", alt: "How to use it" },
      {
        src: "/images/BD 7 What you_ll walk away with.jpg",
        alt: "What you'll walk away with",
      },
      {
        src: "/images/BD 8 Instant Download - Digital PDF.jpg",
        alt: "Instant download — digital PDF",
      },
      { src: "/images/BD 9 The Brain Dump.jpg", alt: "When it's time" },
    ],
    signupHeading: "Clear your head in minutes",
    signupShortDescription:
      "A simple way to get everything out of your head and onto paper — no organising, no fixing, just space to breathe.",
    signupCtaLabel: "Download The Brain Dump",
    signupDownloadUrl: "https://go.turningtidesproject.com/brain-dump",
    signupDisclosureNote: "",
  },
  {
    type: "free_resource",
    id: "fr-2",
    slug: "grateful-tides",
    title: "Grateful Tides Journal",
    subtitle: "A place to hold onto the moments that matter.",
    description: "",
    imageSrc: "/images/journal.png",
    imageAlt: "Grateful Tides Journal",
    status: "available",
    pdfUrl: "", // TODO: set actual PDF URL
    gallery: [
      {
        src: "/images/GT 1 Front Cover - Grateful Tides.jpg",
        alt: "Front cover — Grateful Tides",
      },
      {
        src: "/images/GT 2 When caring takes over.jpg",
        alt: "When caring takes over",
      },
      { src: "/images/GT 3 What it helps with.jpg", alt: "What it helps with" },
      { src: "/images/GT 4 What this is.jpg", alt: "What this is" },
      { src: "/images/GT 5 Why carers use it.jpg", alt: "Why carers use it" },
      { src: "/images/GT 6 How to use it.jpg", alt: "How to use it" },
      {
        src: "/images/GT 7 What you_ll walk away with.jpg",
        alt: "What you'll walk away with",
      },
      {
        src: "/images/GT 8 Instant Download - Digital PDF.jpg",
        alt: "Instant download — digital PDF",
      },
      { src: "/images/GT 9 The Brain Dump.jpg", alt: "The Brain Dump" },
    ],
    signupHeading: "A gentle space to capture the moments that matter.",
    signupShortDescription:
      "The quiet conversations, unexpected laughs, precious memories, and special moments with the person you love.",
    signupCtaLabel: "Download Grateful Tides",
    signupDownloadUrl: "https://go.turningtidesproject.com/grateful-tides",
    signupDisclosureNote: "",
  },
];

export function getDigitalProduct(slug: string) {
  return digitalProducts.find((p) => p.slug === slug);
}

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export function getFreeResource(slug: string) {
  return freeResources.find((r) => r.slug === slug);
}

