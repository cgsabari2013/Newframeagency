/**
 * NEWFRAME AGENCY — central site configuration.
 * Update the values marked TODO before launch; every page reads from here.
 */

export const site = {
  name: "NewFrame Agency",
  legalName: "NEWFRAME AGENCY",
  tagline: "From Idea to Impact.",
  positioning: "Creative Design. Digital Marketing. Business Growth.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://newframeagency.com").replace(/\/$/, ""),
  description:
    "NewFrame is a creative and digital marketing agency in Pollachi, Coimbatore — branding, social media, performance marketing, SEO, websites and video for ambitious businesses in India and beyond.",

  phoneDisplay: "+91 96880 75750",
  phoneHref: "tel:+919688075750",

  email: "contact.newframeagency@gmail.com",

  address: {
    lines: ["2/160 Raju Nagar,", "Chinnampalayam,", "Pollachi, Coimbatore,", "Tamil Nadu - 642003."],
    street: "2/160 Raju Nagar, Chinnampalayam",
    locality: "Pollachi",
    district: "Coimbatore",
    region: "Tamil Nadu",
    postalCode: "642003",
    country: "IN",
  },

  // TODO: paste your profile URLs. Empty entries render as inactive icons.
  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
    youtube: "",
  },

  // Enquiries are handled by /api/enquiry (Supabase + Resend). See SETUP-LEADS.md.
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/work/", label: "Our Work" },
  { href: "/contact/", label: "Contact" },
];


export const mapQuery = encodeURIComponent(
  "2/160 Raju Nagar, Chinnampalayam, Pollachi, Coimbatore, Tamil Nadu 642003"
);
