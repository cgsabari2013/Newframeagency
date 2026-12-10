/**
 * SAMPLE PORTFOLIO PLACEHOLDERS
 * These are clearly-labelled concept slots, not real client work.
 * Replace each entry with a genuine project (and real images) when available.
 * Never add results here unless they are verified.
 */

export type VisualKind = "brand" | "social" | "web" | "app" | "motion" | "video" | "ads" | "print";

export type Project = {
  slug: string;
  title: string;
  homeCategory: string; // used by the homepage filter
  workCategory: string; // used by the Our Work page filter
  industry: string;
  visual: VisualKind;
  tone: "burgundy" | "orange" | "peach" | "charcoal" | "sand";
  summary: string;
  objective: string;
  strategy: string;
  approach: string;
  deliverables: string[];
  verifiedResults?: string[]; // leave undefined until results are verified
};

export const projects: Project[] = [
  {
    slug: "brand-identity-system",
    title: "Brand Identity System",
    homeCategory: "Branding",
    workCategory: "Branding",
    industry: "Sample sector: speciality café & bakery",
    visual: "brand",
    tone: "burgundy",
    summary: "A sample concept showing how a complete identity — logo, palette, type and voice — can be built from one core idea.",
    objective: "Show how a local food business could build a premium, recognisable identity that works across packaging, signage and social media.",
    strategy: "Start with positioning: who the brand serves, what it should feel like and how it differs. Every visual decision traces back to that brief.",
    approach: "A flexible logo family, a warm two-colour palette, an expressive headline typeface and a simple illustration style that scales from cup sleeves to billboards.",
    deliverables: ["Logo suite", "Colour & type system", "Brand guidelines", "Stationery", "Packaging mockups", "Social templates"],
  },
  {
    slug: "social-launch-campaign",
    title: "Social Launch Campaign",
    homeCategory: "Social Media Campaigns",
    workCategory: "Social Media",
    industry: "Sample sector: lifestyle retail",
    visual: "social",
    tone: "peach",
    summary: "A sample 30-day launch plan with carousel, Reels and story formats designed around one campaign idea.",
    objective: "Demonstrate how a new store opening could build awareness and footfall through a structured social rollout.",
    strategy: "A teaser → reveal → launch → community content arc, with each week focused on one audience action.",
    approach: "Bold typographic carousels, short behind-the-scenes Reels and interactive stories using a consistent grid rhythm.",
    deliverables: ["Content calendar", "Carousel templates", "Reels scripts", "Story stickers & polls", "Caption bank"],
  },
  {
    slug: "service-business-website",
    title: "Service Business Website",
    homeCategory: "Website Design",
    workCategory: "Website Design",
    industry: "Sample sector: healthcare clinic",
    visual: "web",
    tone: "sand",
    summary: "A sample responsive website concept built around clear service pages and an easy appointment journey.",
    objective: "Show how a service business can turn visitors into enquiries with a fast, trustworthy, mobile-first site.",
    strategy: "Map the top visitor questions, then design pages that answer them in order — with a clear call to action at each step.",
    approach: "Calm layouts, generous type, accessible colour contrast and a sticky enquiry button on mobile.",
    deliverables: ["Sitemap & wireframes", "UI design", "Responsive build", "On-page SEO setup", "Analytics setup"],
  },
  {
    slug: "booking-app-interface",
    title: "Booking App Interface",
    homeCategory: "UI/UX Design",
    workCategory: "UI/UX",
    industry: "Sample sector: fitness & wellness",
    visual: "app",
    tone: "charcoal",
    summary: "A sample UX concept for a class-booking app, from user flows to a polished interface system.",
    objective: "Demonstrate a booking flow that takes a member from opening the app to a confirmed class in a few taps.",
    strategy: "User flows and low-fidelity prototypes first; visual design only once the journey feels effortless.",
    approach: "A component-based UI kit, clear states for every action and motion that confirms progress.",
    deliverables: ["User flows", "Wireframes", "UI kit", "High-fidelity screens", "Clickable prototype"],
  },
  {
    slug: "logo-animation-motion-kit",
    title: "Logo Animation & Motion Kit",
    homeCategory: "Motion Graphics",
    workCategory: "Video & Motion Graphics",
    industry: "Sample sector: technology start-up",
    visual: "motion",
    tone: "orange",
    summary: "A sample motion language: logo reveal, transitions and lower-thirds that give a brand its own rhythm.",
    objective: "Show how a brand can move consistently across videos, Reels and presentations.",
    strategy: "Define motion principles — easing, timing and direction — that reflect the brand's personality.",
    approach: "A signature logo reveal, a set of transitions and reusable animated text templates.",
    deliverables: ["Logo animation", "Transition pack", "Lower-thirds", "Motion guidelines"],
  },
  {
    slug: "product-promo-film",
    title: "Product Promo Film",
    homeCategory: "Video Production",
    workCategory: "Video & Motion Graphics",
    industry: "Sample sector: consumer electronics",
    visual: "video",
    tone: "charcoal",
    summary: "A sample storyboard and edit plan for a 30-second product film with vertical cut-downs.",
    objective: "Demonstrate how one shoot can produce a hero film plus short-form edits for every platform.",
    strategy: "Script around one customer problem and one product moment; plan shots for 16:9 and 9:16 from day one.",
    approach: "Macro product shots, kinetic typography and a punchy sound-led edit.",
    deliverables: ["Script & storyboard", "Hero film", "Reels / Shorts cut-downs", "Thumbnail set"],
  },
  {
    slug: "performance-ad-creative-set",
    title: "Performance Ad Creative Set",
    homeCategory: "Digital Advertising",
    workCategory: "Advertising Campaigns",
    industry: "Sample sector: education & courses",
    visual: "ads",
    tone: "orange",
    summary: "A sample ad system with multiple hooks and formats, built for structured A/B testing.",
    objective: "Show how a lead-generation campaign can test messages quickly and learn what resonates.",
    strategy: "Three hooks × three formats, one variable changed at a time, with a clear testing calendar.",
    approach: "Static, carousel and short video ads sharing one design system so winners can scale fast.",
    deliverables: ["Messaging matrix", "Static ads", "Carousel ads", "Video ads", "Landing page wireframe"],
  },
  {
    slug: "packaging-print-collateral",
    title: "Packaging & Print Collateral",
    homeCategory: "Branding",
    workCategory: "Graphic Design",
    industry: "Sample sector: organic foods",
    visual: "print",
    tone: "peach",
    summary: "A sample packaging range and brochure system designed to stand out on a crowded shelf.",
    objective: "Demonstrate a product range where every variant is distinct yet unmistakably one brand.",
    strategy: "A fixed brand block plus a flexible colour-coded variant system.",
    approach: "Tactile illustration, clear hierarchy for key information and print-ready dielines.",
    deliverables: ["Packaging range", "Labels", "Product catalogue", "Shelf talkers", "Print specifications"],
  },
];

export const homeCategories = [
  "All",
  "Branding",
  "Social Media Campaigns",
  "Website Design",
  "UI/UX Design",
  "Motion Graphics",
  "Video Production",
  "Digital Advertising",
];

export const workCategories = [
  "All Projects",
  "Branding",
  "Graphic Design",
  "Social Media",
  "Website Design",
  "UI/UX",
  "Video & Motion Graphics",
  "Advertising Campaigns",
];
