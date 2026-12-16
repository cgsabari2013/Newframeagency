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
    "NewFrame Agency is a creative and digital marketing agency based in Pollachi, Coimbatore, India. It provides branding, websites, UI/UX, SEO, paid ads, social media, motion graphics and video for businesses in India, the USA, Europe and the Gulf.",

  // Where the agency offers its services (used in structured data and the "At a glance" table).
  markets: [
    { type: "Country", name: "India" },
    { type: "Country", name: "United States" },
    { type: "Place", name: "Europe" },
    { type: "Country", name: "Saudi Arabia" },
    { type: "Country", name: "United Arab Emirates" },
    { type: "Country", name: "Qatar" },
    { type: "Country", name: "Kuwait" },
    { type: "Country", name: "Bahrain" },
    { type: "Country", name: "Oman" },
  ],
  currencies: ["INR", "USD"],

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
    // These also go into structured data (sameAs), so use the agency's own accounts, not personal profiles.
    instagram: "https://www.instagram.com/newframe.agency/",
    facebook: "https://www.facebook.com/profile.php?id=61597256147065",
    linkedin: "https://www.linkedin.com/company/newframe-agency/",
    youtube: "https://www.youtube.com/channel/UCLkMZ_GqjFIXZvbm9uftdJQ",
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
