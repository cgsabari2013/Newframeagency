import { NextResponse } from "next/server";
import { FORM_TYPES, validateLead, type FormType } from "@/lib/leads";
import { ConfigError, insertLead, markNotified } from "@/lib/server/db";
import { sendCustomerAcknowledgement, sendLeadNotification } from "@/lib/server/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* Best-effort per-instance rate limit: 5 submissions / 10 minutes / IP. */
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now(), win = 10 * 60_000;
  const list = (hits.get(ip) || []).filter((t) => now - t < win);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 5;
}

const fail = (status: number, message: string, extra: object = {}) => NextResponse.json({ ok: false, message, ...extra }, { status });

export async function POST(req: Request) {
  const len = Number(req.headers.get("content-length") || 0);
  if (len > 20_000) return fail(413, "Your message is too long. Please shorten it and try again.");

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return fail(400, "We couldn't read your submission. Please try again."); }

  // Spam protection: hidden honeypot field + minimum fill time.
  if (typeof body.website === "string" && body.website.trim() !== "") return fail(400, "Your submission could not be accepted.");
  const startedAt = Number(body.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 2500) return fail(400, "That was quick! Please take a moment to review your details and submit again.");

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return fail(429, "Too many submissions from your connection. Please wait a few minutes and try again.");

  const formType: FormType = FORM_TYPES.includes(body.formType as FormType) ? (body.formType as FormType) : "contact";
  const { ok, values, errors } = validateLead(body as never, formType);
  if (!ok) return fail(422, "Please correct the highlighted fields.", { errors });
  const sourcePage = typeof body.sourcePage === "string" ? body.sourcePage.slice(0, 200) : "";

  // 1) Save first — success is only reported once the lead is stored.
  let stored;
  try {
    stored = await insertLead(values, formType, sourcePage);
  } catch (e) {
    console.error("[enquiry] storage failed:", e instanceof Error ? e.message : e);
    if (e instanceof ConfigError) return fail(503, "Our enquiry system is being set up and can't accept submissions right now. Please try again a little later.");
    return fail(500, "We couldn't save your enquiry just now. Please try again in a moment.");
  }

  // 2) Notify the business and acknowledge the customer. Failures are logged, never hidden from the lead record.
  const [notify, ack] = await Promise.allSettled([
    sendLeadNotification(values, formType, stored.submitted_at, stored.id, sourcePage),
    sendCustomerAcknowledgement(values),
  ]);
  if (notify.status === "fulfilled") await markNotified(stored.id);
  else console.error("[enquiry] notification email failed:", notify.reason instanceof Error ? notify.reason.message : notify.reason);
  if (ack.status === "rejected") console.error("[enquiry] acknowledgement email failed:", ack.reason instanceof Error ? ack.reason.message : ack.reason);

  return NextResponse.json({ ok: true, id: stored.id });
}

export function GET() {
  return fail(405, "Method not allowed");
}
