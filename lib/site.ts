/**
 * NEWFRAME AGENCY — central site configuration.
 * Update the values marked TODO before launch; every page reads from here.
 */

export const site = {
  name: "NewFrame Agency",
  legalName: "NEWFRAME AGENCY",
  tagline: "From Idea to Impact.",
  positioning: "Creative Design. Digital Marketing. Business Growth.",
  // TODO: replace with the real domain (or set NEXT_PUBLIC_SITE_URL at build time).
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.newframeagency.com").replace(/\/$/, ""),
  description:
    "NewFrame is a creative and digital marketing agency in Pollachi, Coimbatore — branding, social media, performance marketing, SEO, websites and video for ambitious businesses in India and beyond.",

  // TODO: confirm the number. As supplied it has 9 digits after +91 (Indian mobiles have 10).
  phoneDisplay: "+91 68807 5750",
  whatsappNumber: "91688075750", // digits only, used for https://wa.me/<number>

  // TODO: add the official business email. Email links appear across the site automatically once set.
  email: "",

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

  // Optional form backend (Formspree, Web3Forms, Getform, your own API…).
  // Set NEXT_PUBLIC_FORM_ENDPOINT at build time. Without it, forms hand the enquiry to WhatsApp
  // and say so honestly — they never show a fake "sent" message.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/work/", label: "Our Work" },
  { href: "/contact/", label: "Contact" },
];

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const mapQuery = encodeURIComponent(
  "2/160 Raju Nagar, Chinnampalayam, Pollachi, Coimbatore, Tamil Nadu 642003"
);
