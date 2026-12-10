export type ServiceIconKey =
  | "brand"
  | "social"
  | "ads"
  | "seo"
  | "web"
  | "video"
  | "content"
  | "email"
  | "influencer"
  | "strategy";

export type Service = {
  slug: string;
  no: string;
  title: string;
  short: string;
  footerLabel?: string;
  icon: ServiceIconKey;
  description: string;
  items: string[];
};

export const services: Service[] = [
  {
    slug: "branding-creative-design",
    no: "01",
    title: "Branding & Creative Design",
    short: "Identity systems, logos and creative assets that make your business instantly recognisable.",
    footerLabel: "Branding & Design",
    icon: "brand",
    description:
      "We create memorable brand identities and creative assets that communicate your business personality and help you stand out.",
    items: [
      "Brand Strategy & Positioning",
      "Logo Design & Brand Identity",
      "Brand Guidelines",
      "Business Cards & Stationery",
      "Marketing Collateral",
      "Brochure & Catalogue Design",
      "Packaging Design",
      "Corporate Presentation Design",
      "Social Media Creatives",
      "Advertising & Campaign Design",
    ],
  },
  {
    slug: "social-media-marketing",
    no: "02",
    title: "Social Media Marketing",
    short: "Consistent, scroll-stopping content and community management across every platform.",
    footerLabel: "Social Media Marketing",
    icon: "social",
    description:
      "Build an engaging social presence, connect with your audience and create consistent brand visibility.",
    items: [
      "Social Media Strategy",
      "Instagram Marketing",
      "Facebook Marketing",
      "LinkedIn Marketing",
      "YouTube Marketing",
      "Social Media Account Management",
      "Content Calendar Planning",
      "Post & Carousel Creation",
      "Reels & Shorts",
      "Community Management",
      "Social Media Analytics",
    ],
  },
  {
    slug: "performance-marketing",
    no: "03",
    title: "Performance Marketing & Paid Ads",
    short: "Data-driven Meta, Google and LinkedIn campaigns built to generate qualified leads.",
    footerLabel: "Performance Marketing",
    icon: "ads",
    description:
      "Reach the right audience with data-driven advertising campaigns designed to generate leads and business opportunities.",
    items: [
      "Meta Ads (Facebook & Instagram)",
      "Google Search Ads",
      "Google Display Ads",
      "YouTube Advertising",
      "LinkedIn Ads",
      "Lead Generation Campaigns",
      "Retargeting & Remarketing",
      "Conversion Tracking",
      "Campaign Optimisation",
      "ROI & ROAS Reporting",
    ],
  },
  {
    slug: "seo",
    no: "04",
    title: "Search Engine Optimisation (SEO)",
    short: "Technical, on-page and local SEO that builds lasting organic visibility.",
    footerLabel: "SEO",
    icon: "seo",
    description: "Improve your search visibility, attract relevant visitors and build long-term organic growth.",
    items: [
      "SEO Strategy & Audit",
      "On-Page SEO",
      "Off-Page SEO",
      "Technical SEO",
      "Local SEO",
      "Keyword Research",
      "Competitor Analysis",
      "Content SEO",
      "Google Business Profile Optimisation",
      "Link Building",
      "SEO Performance Reporting",
    ],
  },
  {
    slug: "website-design-development",
    no: "05",
    title: "Website Design & Development",
    short: "Fast, responsive websites and landing pages designed to convert visitors.",
    footerLabel: "Website Development",
    icon: "web",
    description:
      "Create high-performing digital experiences that combine attractive design, usability and functionality.",
    items: [
      "Business Website Development",
      "Corporate Website Design",
      "Landing Page Design",
      "E-commerce Website Development",
      "WordPress Websites",
      "Webflow Websites",
      "Custom Website Development",
      "UI/UX Design",
      "Responsive Web Design",
      "Website Redesign",
      "Website Maintenance",
    ],
  },
  {
    slug: "video-production-motion-graphics",
    no: "06",
    title: "Video Production & Motion Graphics",
    short: "Brand films, explainers, reels and motion design that tell your story in seconds.",
    footerLabel: "Video Production",
    icon: "video",
    description:
      "Tell your brand story through engaging video content, motion graphics and compelling visual storytelling.",
    items: [
      "Promotional Videos",
      "Brand Videos",
      "Corporate Videos",
      "Product Explainer Videos",
      "Motion Graphics",
      "2D Animation",
      "Logo Animation",
      "Instagram Reels",
      "YouTube Videos",
      "Video Editing",
      "Product Advertisement Videos",
    ],
  },
  {
    slug: "content-marketing-copywriting",
    no: "07",
    title: "Content Marketing & Copywriting",
    short: "Words that sell — website copy, blogs, ads and captions with a clear brand voice.",
    footerLabel: "Content Marketing",
    icon: "content",
    description:
      "Create valuable content that attracts attention, communicates your message and builds audience trust.",
    items: [
      "Content Strategy",
      "Blog Writing",
      "Website Copywriting",
      "Social Media Captions",
      "Ad Copywriting",
      "Email Newsletter Content",
      "SEO Blog Content",
      "Content Repurposing",
      "Brand Storytelling",
    ],
  },
  {
    slug: "email-whatsapp-marketing",
    no: "08",
    title: "Email & WhatsApp Marketing",
    short: "Automated, personal journeys that nurture leads and bring customers back.",
    icon: "email",
    description:
      "Build stronger customer relationships through personalised communication and automated marketing campaigns.",
    items: [
      "Email Campaign Management",
      "Email Newsletter Design",
      "Email Automation",
      "Lead Nurturing",
      "Customer Retention Campaigns",
      "WhatsApp Business Setup",
      "WhatsApp Campaigns",
      "Automated Follow-ups",
    ],
  },
  {
    slug: "influencer-reputation-marketing",
    no: "09",
    title: "Influencer & Online Reputation Marketing",
    short: "Creator partnerships, UGC and review management that build real credibility.",
    icon: "influencer",
    description:
      "Expand your brand reach through creator collaborations, authentic content and reputation management.",
    items: [
      "Influencer Identification",
      "Influencer Campaign Management",
      "Creator Collaborations",
      "UGC Content Campaigns",
      "Online Reputation Management",
      "Customer Review Management",
      "Brand Monitoring",
    ],
  },
  {
    slug: "digital-strategy-analytics",
    no: "10",
    title: "Digital Strategy & Analytics",
    short: "Funnels, tracking and dashboards so every marketing decision is backed by data.",
    icon: "strategy",
    description:
      "Make smarter marketing decisions through strategic planning, analytics and continuous optimisation.",
    items: [
      "Digital Marketing Consultation",
      "Competitor Research",
      "Marketing Funnel Strategy",
      "Lead Generation Strategy",
      "Conversion Rate Optimisation (CRO)",
      "Google Analytics 4 Setup",
      "Google Tag Manager",
      "Marketing Dashboard",
      "Monthly Performance Reports",
    ],
  },
];

export const capabilities = [
  "Branding",
  "Digital Marketing",
  "Web Design",
  "Social Media",
  "Performance Marketing",
  "Video Production",
];
