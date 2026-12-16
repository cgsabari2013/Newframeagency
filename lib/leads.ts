/**
 * Shared lead definitions — used by the forms (browser) AND the API route (server),
 * so both sides validate exactly the same way.
 */
import { services } from "./services";

export const FORM_TYPES = ["consultation", "booking", "project", "service", "contact"] as const;
export type FormType = (typeof FORM_TYPES)[number];

export const SERVICE_OPTIONS = [
  ...services.map((s) => s.title),
  "General Business Discussion",
  "Not sure yet — need advice",
];

export const BUDGET_UNSURE = "Not sure yet / let's discuss";
export const BUDGET_GROUPS = [
  { label: "Indian rupees (INR)", options: ["Under ₹25,000", "₹25,000 – ₹75,000", "₹75,000 – ₹2,00,000", "₹2,00,000 – ₹5,00,000", "Above ₹5,00,000"] },
  { label: "US dollars (USD)", options: ["Under US$500", "US$500 – US$1,500", "US$1,500 – US$5,000", "Above US$5,000"] },
];
export const BUDGET_OPTIONS = [...BUDGET_GROUPS.flatMap((g) => g.options), BUDGET_UNSURE];

export const TIME_OPTIONS = [
  "Morning (10 AM – 12 PM IST)",
  "Afternoon (12 PM – 3 PM IST)",
  "Late afternoon (3 PM – 6 PM IST)",
  "Evening (6 PM – 8 PM IST)",
  "Flexible",
];

export type LeadInput = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  preferredDate: string;
  preferredTime: string;
  projectDescription: string;
};

export const EMPTY_LEAD: LeadInput = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  preferredDate: "",
  preferredTime: "",
  projectDescription: "",
};

export const LEAD_LABELS: Record<keyof LeadInput, string> = {
  fullName: "Full Name",
  email: "Email Address",
  phone: "Mobile Number",
  company: "Business / Company Name",
  service: "Service Interested In",
  budget: "Estimated Budget",
  preferredDate: "Preferred Consultation Date",
  preferredTime: "Preferred Consultation Time",
  projectDescription: "Project Description / Requirements",
};

const LIMITS: Record<keyof LeadInput, number> = {
  fullName: 120,
  email: 254,
  phone: 25,
  company: 160,
  service: 120,
  budget: 60,
  preferredDate: 10,
  preferredTime: 60,
  projectDescription: 4000,
};

export const requiresSchedule = (t: FormType) => t === "booking";

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;

/** Today's date in India (YYYY-MM-DD), independent of the server's time zone. */
export function todayIST(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

export function validateLead(raw: Partial<Record<keyof LeadInput, unknown>>, formType: FormType) {
  const v = {} as LeadInput;
  for (const k of Object.keys(EMPTY_LEAD) as (keyof LeadInput)[]) {
    const val = raw[k];
    v[k] = typeof val === "string" ? val.trim().replace(/\s+/g, k === "projectDescription" ? " " : " ") : "";
  }
  // keep line breaks in the description
  if (typeof raw.projectDescription === "string") v.projectDescription = raw.projectDescription.trim();

  const e: Partial<Record<keyof LeadInput, string>> = {};
  for (const k of Object.keys(LIMITS) as (keyof LeadInput)[]) {
    if (v[k].length > LIMITS[k]) e[k] = `Please keep this under ${LIMITS[k]} characters.`;
  }

  if (v.fullName.length < 2) e.fullName = "Please enter your full name.";
  if (!v.email) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(v.email)) e.email = "Please enter a valid email address.";

  const digits = v.phone.replace(/\D/g, "");
  // Optional, but if a number is given it must be usable.
  if (v.phone && (!/^\+?[\d\s()-]+$/.test(v.phone) || digits.length < 7 || digits.length > 15))
    e.phone = "Please check the number and include your country code, for example +91 or +966.";

  if (!v.service) e.service = "Please choose the service you're interested in.";
  else if (!SERVICE_OPTIONS.includes(v.service)) e.service = "Please choose a service from the list.";

  if (v.budget && !BUDGET_OPTIONS.includes(v.budget)) e.budget = "Please choose a budget range from the list.";

  const needSchedule = requiresSchedule(formType);
  if (needSchedule && !v.preferredDate) e.preferredDate = "Please choose a preferred date.";
  if (v.preferredDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v.preferredDate) || Number.isNaN(Date.parse(v.preferredDate))) e.preferredDate = "Please choose a valid date.";
    else if (v.preferredDate < todayIST()) e.preferredDate = "Please choose today or a future date.";
  }
  if (needSchedule && !v.preferredTime) e.preferredTime = "Please choose a preferred time.";
  if (v.preferredTime && !TIME_OPTIONS.includes(v.preferredTime)) e.preferredTime = "Please choose a time from the list.";

  if (v.projectDescription.length < 10) e.projectDescription = "Please tell us a little about your project (at least 10 characters).";

  return { values: v, errors: e, ok: Object.keys(e).length === 0 };
}
