export type NavLink = {
  label: string;
  href: string;
};

export type HighlightStat = {
  value: string;
  label: string;
  detail: string;
};

export type PlanOption = {
  id: string;
  title: string;
  badge?: string;
  price: string;
  cadence: string;
  description: string;
  perks: string[];
  ctaLabel: string;
  ctaHref: string;
  footnote?: string;
};

export type FeatureStory = {
  id: string;
  eyebrow: string;
  title: string;
  copy: string;
  highlights: string[];
  image: string;
  href: string;
};

export type ComparisonFeature = {
  label: string;
  free: string;
  premium: string;
};

export type AddOnBundle = {
  eyebrow: string;
  title: string;
  copy: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  result: string;
};

export type FAQ = {
  question: string;
  answer: string;
};

export type FooterColumn = {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
};

export const navLinks: NavLink[] = [
  { label: "Membership", href: "#plans" },
  { label: "Platform", href: "#features" },
  { label: "Sensors", href: "#add-on" },
  { label: "Stories", href: "#testimonials" },
  { label: "Support", href: "#faq" },
];

export const heroContent = {
  eyebrow: "Memberships & Sensors",
  title: "Play smarter with the Official Game Tracker of the PGA TOUR",
  description:
    "Arccos blends automatic shot tracking with A.I. rangefinder adjustments and strokes gained analytics built from 775M+ shots so you can make confident decisions every swing.",
  highlights: [
    "Official Game Tracker of the PGA TOUR",
    "Trusted by PING, Cobra, TaylorMade & more",
    "30-day membership trial included with activation",
  ],
  primaryCta: {
    label: "Activate membership",
    href: "https://activate.arccosgolf.com",
  },
  secondaryCta: {
    label: "Compare plans",
    href: "#plans",
  },
};

export const statHighlights: HighlightStat[] = [
  {
    value: "775M+",
    label: "shots captured",
    detail: "Fueling the Arccos A.I. caddie engine",
  },
  {
    value: "50K+",
    label: "mapped courses",
    detail: "With wind, slope & weather adjustments",
  },
  {
    value: "5.2",
    label: "strokes saved",
    detail: "Average during the first year with Arccos",
  },
];

export const planOptions: PlanOption[] = [
  {
    id: "individual",
    title: "Individual Membership",
    badge: "Most popular",
    price: "$12.99",
    cadence: "per month • billed annually",
    description:
      "Unlimited shot tracking, A.I. rangefinder adjustments, and personalized strokes gained insights for one golfer.",
    perks: [
      "30-day free trial for new members",
      "Automatic shot tracking with Smart Sensors or Apple Watch",
      "Club-by-club smart distances updated after every round",
      "Strokes Gained by facet with personalized benchmarks",
      "A.I. rangefinder with live wind, temp, altitude & slope",
    ],
    ctaLabel: "Activate now",
    ctaHref: "https://activate.arccosgolf.com",
    footnote: "Includes access on iOS, Android, Apple Watch & Link Pro.",
  },
  {
    id: "family",
    title: "Family Membership",
    price: "$19.99",
    cadence: "per month • up to 4 players",
    description:
      "Share the Arccos experience with the golfers in your household and manage every bag from one dashboard.",
    perks: [
      "Up to four individual Arccos profiles",
      "Shared access to equipment & bag setups",
      "Priority sensor replacement protection",
      "Link Pro multi-user pairing",
      "Premium support with live onboarding",
    ],
    ctaLabel: "Start a family plan",
    ctaHref: "https://activate.arccosgolf.com/family",
    footnote: "Sensors sold separately. Add Smart Sensors or Grips at checkout.",
  },
  {
    id: "student",
    title: "Student Membership",
    price: "$99",
    cadence: "per year • verified students",
    description:
      "Unlock the full Arccos platform at a reduced rate for high school, collegiate, or PGA HOPE golfers.",
    perks: [
      "Same features as Individual Membership",
      "Coach-connected dashboards & practice goals",
      "Complimentary virtual onboarding session",
      "Exclusive pricing on sensor bundles",
    ],
    ctaLabel: "Verify & join",
    ctaHref: "https://activate.arccosgolf.com/student",
    footnote: "Requires verification through Student Beans or PGA HOPE partner.",
  },
];

export const featureStories: FeatureStory[] = [
  {
    id: "tracking",
    eyebrow: "Automatic Shot Tracking",
    title: "Capture every swing with zero disruption",
    copy: "Pair Arccos Smart Sensors, Smart Grips, or Apple Watch with the Arccos app to log every shot automatically and surface trends the moment you walk off the course.",
    highlights: [
      "Hands-free shot detection across 14 clubs",
      "Seamless Link Pro, Apple Watch, or phone-in-pocket capture",
      "Club-by-club smart distances that update after every round",
    ],
    image: "/tracking.jpg",
    href: "https://www.arccosgolf.com/pages/automatic-shot-tracking",
  },
  {
    id: "analytics",
    eyebrow: "Strokes Gained Analytics",
    title: "Turn 775M+ shots into personalized coaching",
    copy: "Arccos benchmarks every part of your game against similar golfers to reveal where you lose strokes and how to practice with purpose.",
    highlights: [
      "Facet-by-facet strokes gained with personalized targets",
      "Round recap cards that highlight make-or-break moments",
      "Practice plans built from your actual performance gaps",
    ],
    image: "/insights.jpg",
    href: "https://www.arccosgolf.com/pages/strokes-gained-analytics",
  },
  {
    id: "rangefinder",
    eyebrow: "A.I. Rangefinder",
    title: "The smartest number in golf",
    copy: "Real-time yardages adjust for wind, slope, temperature, humidity, and altitude—personalized to your game so you swing with conviction.",
    highlights: [
      "See true playing distance for every target",
      "Toggle tournament mode with a single tap",
      "Weather intelligence sourced from global providers",
    ],
    image: "/rangefinder.jpg",
    href: "https://www.arccosgolf.com/pages/ai-rangefinder",
  },
];

export const comparisonMatrix: ComparisonFeature[] = [
  {
    label: "Automatic shot tracking",
    free: "3 trial rounds with manual edits",
    premium: "Unlimited rounds with club-by-club diagnostics",
  },
  {
    label: "A.I. rangefinder adjustments",
    free: "Wind & slope estimates only",
    premium: "Personalized wind, slope, temp, humidity & altitude",
  },
  {
    label: "Strokes gained analytics",
    free: "Summary stats & fairway/green hit rates",
    premium: "Facet benchmarks, trends & personalized goals",
  },
  {
    label: "Smart club distances",
    free: "Recent round averages",
    premium: "Dynamic distances with outlier filtering",
  },
  {
    label: "Coaching & sharing",
    free: "Export scorecards",
    premium: "Coach dashboards, Arccos Team sharing & competitions",
  },
  {
    label: "Hardware integrations",
    free: "iPhone or Android only",
    premium: "Link Pro, Apple Watch, Samsung Watch & more",
  },
];

export const addOnBundle: AddOnBundle = {
  eyebrow: "Add Smart Sensors or Link Pro",
  title: "Complete the system with hardware built for every bag",
  copy: "Pair your membership with Arccos Smart Sensors, Smart Grips, or the Link Pro clip to capture every shot without a phone in your pocket.",
  bullets: [
    "New Link Pro clips to your belt for truly phone-free golf",
    "Smart Sensors ship pre-paired for 5-minute setup",
    "Engineered with PING, Cobra, TaylorMade & Cleveland",
  ],
  ctaLabel: "Shop hardware bundles",
  ctaHref: "https://www.arccosgolf.com/collections/hardware",
  image: "/sensors.jpg",
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Arccos gave me the confidence to play aggressive when the numbers favored it. I cut 4 strokes in one season.",
    author: "Jamie L.",
    role: "2.3 handicap • Denver, CO",
    result: "-4.1 strokes gained tee-to-green",
  },
  {
    quote:
      "Seeing my approach performance by club completely changed my practice routine. I finally know what to work on.",
    author: "Chris M.",
    role: "8 handicap • Raleigh, NC",
    result: "+32% GIR from 150-175 yards",
  },
  {
    quote:
      "Family sharing lets me compare rounds with my daughters and keep everyone motivated. The insights are second to none.",
    author: "Sandra & Maya",
    role: "Family plan members • Chicago, IL",
    result: "6 combined strokes saved in 90 days",
  },
];

export const faqs: FAQ[] = [
  {
    question: "What do I need to start using Arccos?",
    answer:
      "Activate a membership, pair Arccos Smart Sensors, Smart Grips, or Apple Watch, and download the Arccos app on iOS or Android. A 30-day trial is included for new members.",
  },
  {
    question: "Do I have to carry my phone during the round?",
    answer:
      "No. With Link Pro or Apple Watch you can capture every shot without a phone in your pocket. You can still keep your phone in the bag for yardages or coaching notes.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. Memberships renew annually, but you can manage or cancel from your dashboard at any time. Your data remains accessible should you rejoin later.",
  },
  {
    question: "Are sensors included with membership?",
    answer:
      "Sensors are sold separately so you can choose Smart Sensors, Smart Grips, or partner club sets. Most bundles include a free membership trial at checkout.",
  },
  {
    question: "Is Arccos tournament legal?",
    answer:
      "Yes. Toggle Tournament Mode in the Arccos app to disable slope, wind, and weather adjustments while still capturing every shot.",
  },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Platform",
    links: [
      { label: "Automatic Shot Tracking", href: "#features" },
      {
        label: "Strokes Gained Analytics",
        href: "https://www.arccosgolf.com/pages/strokes-gained-analytics",
      },
      {
        label: "A.I. Rangefinder",
        href: "https://www.arccosgolf.com/pages/ai-rangefinder",
      },
      {
        label: "Smart Club Distances",
        href: "https://www.arccosgolf.com/pages/smart-distances",
      },
    ],
  },
  {
    title: "Membership",
    links: [
      { label: "Plans & Pricing", href: "#plans" },
      {
        label: "Student Program",
        href: "https://activate.arccosgolf.com/student",
      },
      {
        label: "Family Plan",
        href: "https://activate.arccosgolf.com/family",
      },
      { label: "Gift Cards", href: "https://www.arccosgolf.com/pages/gift" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "https://support.arccosgolf.com" },
      { label: "Contact Us", href: "https://www.arccosgolf.com/pages/contact" },
      { label: "Product Guides", href: "https://support.arccosgolf.com/hc" },
      { label: "Retailers", href: "https://www.arccosgolf.com/pages/find" },
    ],
  },
];

export const legalLinks = [
  { label: "Privacy", href: "https://www.arccosgolf.com/policies/privacy-policy" },
  { label: "Terms", href: "https://www.arccosgolf.com/policies/terms-of-service" },
  { label: "Accessibility", href: "https://www.arccosgolf.com/pages/accessibility" },
];
