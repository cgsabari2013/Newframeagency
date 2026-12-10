import type { Field } from "@/components/forms/EnquiryForm";
import { services } from "./services";

export const serviceOptions = [...services.map((s) => s.title), "Not sure yet — need advice"];
export const serviceFromSlug = (slug: string) => services.find((s) => s.slug === slug)?.title;

export const sessionFields: Field[] = [
  { name: "fullName", label: "Full Name", type: "text", required: true, autoComplete: "name" },
  { name: "email", label: "Email Address", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone Number", type: "tel", required: true, autoComplete: "tel", placeholder: "+91" },
  { name: "company", label: "Company / Business Name", type: "text", autoComplete: "organization" },
  { name: "service", label: "Service Interested In", type: "select", required: true, options: serviceOptions },
  { name: "date", label: "Preferred Meeting Date", type: "date" },
  { name: "project", label: "Tell Us About Your Project", type: "textarea", required: true, placeholder: "Your business, goals and what you'd like help with" },
];

export const budgetOptions = ["Under ₹25,000", "₹25,000 – ₹75,000", "₹75,000 – ₹2,00,000", "₹2,00,000 – ₹5,00,000", "Above ₹5,00,000", "Not sure yet / let's discuss"];

export const contactFields: Field[] = [
  { name: "name", label: "Name", type: "text", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", placeholder: "+91" },
  { name: "company", label: "Company", type: "text", autoComplete: "organization" },
  { name: "service", label: "Service Required", type: "select", required: true, options: serviceOptions },
  { name: "budget", label: "Budget Range", type: "select", options: budgetOptions },
  { name: "details", label: "Project Details", type: "textarea", required: true, placeholder: "What are you looking to achieve?" },
];

export const consultationTopics = [
  "Branding Consultation",
  "Digital Marketing Consultation",
  "Social Media Strategy",
  "Website & UI/UX Consultation",
  "Performance Marketing",
  "General Business Discussion",
];

export const bookingFields: Field[] = [
  { name: "fullName", label: "Full Name", type: "text", required: true, autoComplete: "name" },
  { name: "business", label: "Business Name", type: "text", autoComplete: "organization" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "mobile", label: "Mobile Number", type: "tel", required: true, autoComplete: "tel", placeholder: "+91" },
  { name: "topic", label: "Consultation Topic", type: "select", required: true, options: consultationTopics, full: true },
  { name: "date", label: "Preferred Date", type: "date", required: true },
  { name: "time", label: "Preferred Time", type: "select", required: true, options: ["Morning (10 AM – 12 PM IST)", "Afternoon (12 PM – 3 PM IST)", "Late afternoon (3 PM – 6 PM IST)", "Evening (6 PM – 8 PM IST)", "Flexible"] },
  { name: "info", label: "Additional Information", type: "textarea", placeholder: "Anything we should know before we meet?" },
];
