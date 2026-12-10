"use client";
import { EnquiryForm } from "./forms/EnquiryForm";
import { contactFields, bookingFields, serviceFromSlug } from "@/lib/forms";

const pre = { field: "service", param: "service", map: serviceFromSlug };

export function ContactForm() {
  return <EnquiryForm fields={contactFields} formName="Project enquiry (contact page)" submitLabel="Send Enquiry" preselect={pre}
    note="Fields marked * are required." successNote="We'll review your project details and reply by email or WhatsApp." />;
}

export function BookingForm() {
  return <EnquiryForm fields={bookingFields} formName="1-to-1 session request" submitLabel="Request My Session"
    note="This is a request — your session is confirmed only after we contact you."
    successNote="This is a booking request, not a confirmed meeting. We'll contact you to confirm a date and time that works." />;
}
