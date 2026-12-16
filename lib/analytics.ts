/**
 * Google Analytics 4 — off until NEXT_PUBLIC_GA_ID is set, and never loaded before the visitor accepts.
 * Never pass names, emails, phone numbers or message text to track().
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
export const CONSENT_KEY = "nf-analytics-consent";
export const OPEN_CONSENT_EVENT = "nf:open-consent";
export type Consent = "granted" | "denied";

type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch { return null; }
}

export function saveConsent(v: Consent) {
  try { window.localStorage.setItem(CONSENT_KEY, v); } catch { /* storage blocked: ask again next visit */ }
}

let loaded = false;
export function loadAnalytics() {
  if (!GA_ID || loaded) return;
  loaded = true;
  const w = window as GtagWindow;
  w.dataLayer = w.dataLayer || [];
  // gtag.js requires the real `arguments` object, not an array.
  w.gtag = function gtag() { w.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
  w.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  w.gtag("js", new Date());
  w.gtag("config", GA_ID);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
}

/** Turn analytics off again: remove its cookies, then reload so the script is gone. */
export function unloadAnalytics() {
  if (!loaded) return;
  const host = window.location.hostname;
  const domains = ["", `; domain=${host}`, `; domain=.${host.split(".").slice(-2).join(".")}`];
  document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => n === "_ga" || n.startsWith("_ga_"))
    .forEach((n) => domains.forEach((d) => { document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`; }));
  window.location.reload();
}

export function track(event: string, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  (window as GtagWindow).gtag?.("event", event, params);
}
