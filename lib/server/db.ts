import "server-only";
import type { FormType, LeadInput } from "../leads";

/**
 * Lead storage in Supabase (Postgres) through its REST API — no client SDK needed.
 * Runs only on the server; the secret key never reaches the browser.
 *
 * Env (added automatically by the Vercel ⟷ Supabase Marketplace integration):
 *   SUPABASE_URL                      (or NEXT_PUBLIC_SUPABASE_URL)
 *   SUPABASE_SERVICE_ROLE_KEY         (or SUPABASE_SECRET_KEY)
 */
export class ConfigError extends Error {}

function config() {
  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || "";
  if (!url || !key) throw new ConfigError("Supabase is not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY missing).");
  const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json" };
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`; // legacy JWT service_role key
  return { url, headers };
}

export function dbConfigured() {
  try { config(); return true; } catch { return false; }
}

export type StoredLead = { id: string; submitted_at: string };

export async function insertLead(lead: LeadInput, formType: FormType, sourcePage: string): Promise<StoredLead> {
  const { url, headers } = config();
  const res = await fetch(`${url}/rest/v1/leads`, {
    method: "POST",
    headers: { ...headers, Prefer: "return=representation" },
    body: JSON.stringify({
      full_name: lead.fullName,
      email: lead.email,
      phone: lead.phone,
      company_name: lead.company || null,
      service: lead.service,
      budget: lead.budget || null,
      preferred_date: lead.preferredDate || null,
      preferred_time: lead.preferredTime || null,
      project_description: lead.projectDescription,
      form_type: formType,
      source_page: sourcePage || null,
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Supabase insert failed (${res.status}): ${(await res.text()).slice(0, 300)}`);
  const rows = (await res.json()) as StoredLead[];
  if (!rows?.[0]?.id) throw new Error("Supabase insert returned no row");
  return rows[0];
}

export async function markNotified(id: string) {
  try {
    const { url, headers } = config();
    await fetch(`${url}/rest/v1/leads?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { ...headers, Prefer: "return=minimal" },
      body: JSON.stringify({ notification_sent: true }),
      cache: "no-store",
    });
  } catch (e) {
    console.error("[enquiry] could not flag notification_sent", e);
  }
}
