import { site, whatsappLink } from "./site";

export type SubmitResult =
  | { status: "sent" }
  | { status: "whatsapp"; url: string }
  | { status: "error"; url: string; message: string };

/**
 * Sends a form to the configured backend (NEXT_PUBLIC_FORM_ENDPOINT — e.g. Formspree, Web3Forms, Getform).
 * If no backend is configured we never pretend it was sent: we prepare a WhatsApp message instead.
 */
export async function submitEnquiry(formName: string, data: Record<string, string>, labels: Record<string, string>): Promise<SubmitResult> {
  const lines = Object.entries(data)
    .filter(([k, v]) => v && labels[k])
    .map(([k, v]) => `${labels[k]}: ${v}`);
  const url = whatsappLink(`Hi NewFrame! ${formName}\n\n${lines.join("\n")}`);

  if (!site.formEndpoint) return { status: "whatsapp", url };
  try {
    const res = await fetch(site.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form: formName, _subject: `NewFrame website: ${formName}`, ...data }),
    });
    if (!res.ok) throw new Error(String(res.status));
    return { status: "sent" };
  } catch {
    return { status: "error", url, message: "We couldn't send your message just now." };
  }
}
