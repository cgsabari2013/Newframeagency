"use client";
import { LeadForm } from "./forms/LeadForm";

export function ContactForm() {
  return <LeadForm formType="contact" submitLabel="Send Enquiry" />;
}

export function BookingForm() {
  return <LeadForm formType="booking" submitLabel="Request My Session" />;
}
