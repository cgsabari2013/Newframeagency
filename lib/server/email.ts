import "server-only";
import { LEAD_LABELS, type FormType, type LeadInput } from "../leads";

/**
 * Transactional email through Resend's REST API.
 *
 * Env:
 *   RESEND_API_KEY              (added by the Vercel ⟷ Resend Marketplace integration)
 *   NEWFRAME_RECEIVING_EMAIL    your business inbox — where new enquiries are delivered
 *   NEWFRAME_FROM_EMAIL         optional, e.g. "NewFrame Agency <hello@yourdomain.com>" on a domain verified in Resend.
 *                               Without it, notifications use Resend's test sender and the customer
 *                               acknowledgement is skipped (Resend only lets the test sender mail your own address).
 */
const FORM_LABEL: Record<FormType, string> = {
  consultation: "Consultation request",
  booking: "1-to-1 session request",
  project: "Project enquiry",
  service: "Service enquiry",
  contact: "Contact form enquiry",
};

export function emailStatus() {
  return {
    apiKey: Boolean(process.env.RESEND_API_KEY),
    receiver: Boolean(process.env.NEWFRAME_RECEIVING_EMAIL),
    verifiedSender: Boolean(process.env.NEWFRAME_FROM_EMAIL),
  };
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const fmtIST = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "full", timeStyle: "short" }).format(new Date(iso)) + " IST";
const fmtDate = (d: string) => (d ? new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${d}T00:00:00Z`)) : "");

async function send(payload: Record<string, unknown>) {
  const res = await fetch(`${process.env.RESEND_API_URL || "https://api.resend.com"}/emails`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Resend error ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

function shell(title: string, inner: string) {
  return `<!doctype html><html><body style="margin:0;background:#FAFAF8;font-family:Manrope,Segoe UI,Arial,sans-serif;color:#111111">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAFAF8;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1.5px solid #111111;border-radius:16px;overflow:hidden">
<tr><td style="background:#111111;padding:22px 28px"><span style="font-size:18px;font-weight:800;letter-spacing:.14em;color:#ffffff">NEWFRAME</span><span style="font-size:11px;letter-spacing:.3em;color:#FFD400;margin-left:8px">AGENCY</span></td></tr>
<tr><td style="padding:28px"><h1 style="margin:0 0 6px;font-size:22px;line-height:1.25;color:#111111">${title}</h1>${inner}</td></tr>
<tr><td style="padding:18px 28px;border-top:1px solid #EEEEEA;font-size:12px;color:#666666">NewFrame Agency · From Idea to Impact · Pollachi, Coimbatore, Tamil Nadu</td></tr>
</table></td></tr></table></body></html>`;
}

export async function sendLeadNotification(lead: LeadInput, formType: FormType, submittedAt: string, leadId: string, sourcePage: string) {
  const to = process.env.NEWFRAME_RECEIVING_EMAIL;
  if (!process.env.RESEND_API_KEY || !to) throw new Error("Email not configured (RESEND_API_KEY / NEWFRAME_RECEIVING_EMAIL missing)");
  const from = process.env.NEWFRAME_FROM_EMAIL || "NewFrame Website <onboarding@resend.dev>";

  const rows: [string, string][] = [
    ["Submitted", fmtIST(submittedAt)],
    ["Form", FORM_LABEL[formType]],
    [LEAD_LABELS.fullName, lead.fullName],
    [LEAD_LABELS.email, lead.email],
    [LEAD_LABELS.phone, lead.phone || "— (not given)"],
    [LEAD_LABELS.company, lead.company || "—"],
    [LEAD_LABELS.service, lead.service],
    [LEAD_LABELS.budget, lead.budget || "—"],
    [LEAD_LABELS.preferredDate, fmtDate(lead.preferredDate) || "—"],
    [LEAD_LABELS.preferredTime, lead.preferredTime || "—"],
  ];
  const table = rows
    .map(([k, v], i) => `<tr style="background:${i % 2 ? "#FAFAF8" : "#ffffff"}"><td style="padding:10px 12px;font-size:13px;color:#666666;width:42%;vertical-align:top">${esc(k)}</td><td style="padding:10px 12px;font-size:14px;font-weight:600;color:#111111">${esc(v)}</td></tr>`)
    .join("");
  const inner = `<p style="margin:0 0 20px;font-size:14px;color:#666666">A new enquiry has been submitted on the NewFrame website.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #EEEEEA;border-radius:10px;border-collapse:separate;overflow:hidden">${table}</table>
<h2 style="margin:24px 0 8px;font-size:15px;color:#111111">${esc(LEAD_LABELS.projectDescription)}</h2>
<div style="padding:14px 16px;background:#FFF8CC;border-left:4px solid #FFD400;border-radius:8px;font-size:14px;line-height:1.6;white-space:pre-wrap">${esc(lead.projectDescription)}</div>
<p style="margin:24px 0 0"><a href="mailto:${esc(lead.email)}" style="display:inline-block;background:#FFD400;color:#111111;font-weight:800;text-decoration:none;padding:12px 20px;border-radius:999px">Reply to ${esc(lead.fullName.split(" ")[0])}</a></p>
<p style="margin:18px 0 0;font-size:12px;color:#888888">Lead ID ${esc(leadId)} · saved to your leads database with status “New”${sourcePage ? ` · page ${esc(sourcePage)}` : ""}</p>`;

  const text = [
    "New Enquiry Received – NewFrame Agency",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    `${LEAD_LABELS.projectDescription}:`,
    lead.projectDescription,
    "",
    `Lead ID: ${leadId}`,
  ].join("\n");

  await send({ from, to: [to], reply_to: lead.email, subject: "New Enquiry Received – NewFrame Agency", html: shell("New Enquiry Received", inner), text });
}

export async function sendCustomerAcknowledgement(lead: LeadInput) {
  // Requires a sender on a verified domain; Resend's test sender cannot email customers.
  if (!process.env.RESEND_API_KEY || !process.env.NEWFRAME_FROM_EMAIL) return false;
  const first = lead.fullName.split(" ")[0];
  const inner = `<p style="font-size:15px;line-height:1.65;color:#333333">Hi ${esc(first)},</p>
<p style="font-size:15px;line-height:1.65;color:#333333">Thank you for reaching out to NewFrame Agency. We have received your enquiry about <strong>${esc(lead.service)}</strong> and our team will review your requirements and get in touch with you shortly.</p>
${lead.preferredDate ? `<p style="font-size:15px;line-height:1.65;color:#333333">You asked to meet on <strong>${esc(fmtDate(lead.preferredDate))}</strong>${lead.preferredTime ? ` (${esc(lead.preferredTime)})` : ""}. This is a request — we'll confirm the exact time with you personally.</p>` : ""}
<p style="font-size:15px;line-height:1.65;color:#333333">Warm regards,<br/><strong>Team NewFrame</strong><br/><span style="color:#666666">From Idea to Impact.</span></p>`;
  await send({
    from: process.env.NEWFRAME_FROM_EMAIL,
    to: [lead.email],
    reply_to: process.env.NEWFRAME_RECEIVING_EMAIL || undefined,
    subject: "We've received your enquiry – NewFrame Agency",
    html: shell("Thank you — your enquiry has been received", inner),
    text: `Hi ${first},\n\nThank you for reaching out to NewFrame Agency. We have received your enquiry about ${lead.service} and our team will get in touch with you shortly.\n\nTeam NewFrame`,
  });
  return true;
}
