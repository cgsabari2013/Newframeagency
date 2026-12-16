"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, AlertTriangle, Send, Loader2, RotateCcw } from "lucide-react";
import { Button } from "../ui/Button";
import {
  BUDGET_GROUPS, BUDGET_UNSURE, EMPTY_LEAD, LEAD_LABELS, SERVICE_OPTIONS, TIME_OPTIONS,
  requiresSchedule, todayIST, validateLead, type FormType, type LeadInput,
} from "@/lib/leads";
import { track } from "@/lib/analytics";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; message: string };

const selectBg = `appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='14'%20height='14'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23111111'%20stroke-width='2.5'%3E%3Cpath%20d='m6%209%206%206%206-6'/%3E%3C/svg%3E")] bg-[right_1rem_center] bg-no-repeat pr-10`;

/**
 * The one enquiry form used everywhere. It posts to /api/enquiry, and only shows
 * the success state after the server confirms the lead was saved.
 */
export function LeadForm({ formType, defaultService, submitLabel, onDone, compact = false }: {
  formType: FormType; defaultService?: string; submitLabel?: string; onDone?: () => void; compact?: boolean;
}) {
  const uid = useId();
  const [values, setValues] = useState<LeadInput>({ ...EMPTY_LEAD, service: defaultService && SERVICE_OPTIONS.includes(defaultService) ? defaultService : "" });
  const [errors, setErrors] = useState<Partial<Record<keyof LeadInput, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof LeadInput, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [minDate, setMinDate] = useState<string>();
  const [hp, setHp] = useState("");
  const startedAt = useRef(Date.now());
  const needSchedule = requiresSchedule(formType);

  useEffect(() => {
    setMinDate(todayIST());
    if (!defaultService) {
      const slug = new URLSearchParams(window.location.search).get("service");
      if (slug) import("@/lib/services").then(({ services }) => {
        const t = services.find((s) => s.slug === slug)?.title;
        if (t) setValues((v) => (v.service ? v : { ...v, service: t }));
      });
    }
  }, [defaultService]);

  const fieldError = (k: keyof LeadInput, next: LeadInput) => validateLead(next, formType).errors[k];
  const set = (k: keyof LeadInput, val: string) => {
    const next = { ...values, [k]: val };
    setValues(next);
    if (touched[k]) setErrors((e) => ({ ...e, [k]: fieldError(k, next) }));
  };
  const blur = (k: keyof LeadInput) => { setTouched((t) => ({ ...t, [k]: true })); setErrors((e) => ({ ...e, [k]: fieldError(k, values) })); };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const check = validateLead(values, formType);
    setErrors(check.errors);
    setTouched(Object.fromEntries(Object.keys(EMPTY_LEAD).map((k) => [k, true])));
    if (!check.ok) {
      const first = (Object.keys(EMPTY_LEAD) as (keyof LeadInput)[]).find((k) => check.errors[k]);
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, formType, website: hp, startedAt: startedAt.current, sourcePage: window.location.pathname }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        // Fires only after the server confirms the lead was saved. No personal details are sent.
        track("generate_lead", { form_type: formType, service: values.service });
        setStatus({ kind: "success" });
        return;
      }
      if (res.status === 422 && data.errors) setErrors(data.errors);
      setStatus({ kind: "error", message: data.message || "Something went wrong while sending your enquiry. Please try again." });
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach our server. Please check your internet connection and try again." });
    }
  }

  if (status.kind === "success") return <Success onDone={onDone} />;

  const req = (k: keyof LeadInput) => ["fullName", "email", "service", "projectDescription"].includes(k) || (needSchedule && (k === "preferredDate" || k === "preferredTime"));
  const f = (k: keyof LeadInput) => {
    const id = `${uid}-${k}`;
    const err = touched[k] && errors[k];
    return {
      id, name: k, value: values[k], required: req(k),
      "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-err` : undefined,
      onBlur: () => blur(k),
    } as const;
  };
  const Label = ({ k }: { k: keyof LeadInput }) => (
    <label htmlFor={`${uid}-${k}`} className="mb-1.5 block text-[14px] font-semibold text-charcoal">
      {LEAD_LABELS[k]}{req(k) ? <span className="text-burgundy-rich" aria-hidden> *</span> : k === "phone" ? <span className="font-normal text-muted"> (optional)</span> : null}
    </label>
  );
  const Err = ({ k }: { k: keyof LeadInput }) => (
    <AnimatePresence>
      {touched[k] && errors[k] && (
        <motion.p id={`${uid}-${k}-err`} role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 text-[13.5px] font-medium text-[#B42318]">
          {errors[k]}
        </motion.p>
      )}
    </AnimatePresence>
  );

  return (
    <form noValidate onSubmit={onSubmit} className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`} aria-label="Enquiry form">
      <div><Label k="fullName" /><input {...f("fullName")} autoComplete="name" className="field" onChange={(e) => set("fullName", e.target.value)} /><Err k="fullName" /></div>
      <div><Label k="email" /><input {...f("email")} type="email" autoComplete="email" inputMode="email" className="field" onChange={(e) => set("email", e.target.value)} /><Err k="email" /></div>
      <div><Label k="phone" /><input {...f("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" className="field" onChange={(e) => set("phone", e.target.value)} /><Err k="phone" /></div>
      <div><Label k="company" /><input {...f("company")} autoComplete="organization" className="field" onChange={(e) => set("company", e.target.value)} /><Err k="company" /></div>
      <div>
        <Label k="service" />
        <select {...f("service")} onChange={(e) => set("service", e.target.value)} className={`field ${selectBg} ${values.service ? "" : "text-muted"}`}>
          <option value="">Select a service</option>
          {SERVICE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <Err k="service" />
      </div>
      <div>
        <Label k="budget" />
        <select {...f("budget")} onChange={(e) => set("budget", e.target.value)} className={`field ${selectBg} ${values.budget ? "" : "text-muted"}`}>
          <option value="">Select a range</option>
          {BUDGET_GROUPS.map((g) => <optgroup key={g.label} label={g.label}>{g.options.map((o) => <option key={o} value={o}>{o}</option>)}</optgroup>)}
          <option value={BUDGET_UNSURE}>{BUDGET_UNSURE}</option>
        </select>
        <Err k="budget" />
      </div>
      <div><Label k="preferredDate" /><input {...f("preferredDate")} type="date" min={minDate} className="field" onChange={(e) => set("preferredDate", e.target.value)} /><Err k="preferredDate" /></div>
      <div>
        <Label k="preferredTime" />
        <select {...f("preferredTime")} onChange={(e) => set("preferredTime", e.target.value)} className={`field ${selectBg} ${values.preferredTime ? "" : "text-muted"}`}>
          <option value="">Select a time</option>
          {TIME_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <Err k="preferredTime" />
      </div>
      <div className={compact ? "" : "sm:col-span-2"}>
        <Label k="projectDescription" />
        <textarea {...f("projectDescription")} rows={4} placeholder="Tell us about your business, goals and what you'd like help with" className="field resize-y" onChange={(e) => set("projectDescription", e.target.value)} />
        <Err k="projectDescription" />
      </div>

      {/* honeypot: hidden from people, tempting for bots */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Website<input tabIndex={-1} autoComplete="off" name="website" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
      </div>

      <AnimatePresence>
        {status.kind === "error" && (
          <motion.div role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className={`flex items-start gap-3 rounded-2xl border-[1.5px] border-[#B42318]/30 bg-[#FEF3F2] p-4 text-[14.5px] text-[#7A271A] ${compact ? "" : "sm:col-span-2"}`}>
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
            <span className="flex-1">{status.message} Your details are still here — just press the button again.</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between ${compact ? "" : "sm:col-span-2"}`}>
        <p className="text-[13.5px] leading-snug text-muted">
          Fields marked * are required.{needSchedule ? " Your preferred slot is a request — we'll confirm it personally." : ""}
        </p>
        <Button type="submit" size="lg" disabled={status.kind === "sending"} className="shrink-0"
          icon={status.kind === "sending" ? <Loader2 className="h-[18px] w-[18px] animate-spin" /> : status.kind === "error" ? <RotateCcw className="h-[17px] w-[17px]" /> : <Send className="h-[17px] w-[17px]" />}>
          {status.kind === "sending" ? "Sending…" : status.kind === "error" ? "Try Again" : submitLabel || "Request a Consultation"}
        </Button>
      </div>
    </form>
  );
}

function Success({ onDone }: { onDone?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.focus(); }, []);
  return (
    <motion.div ref={ref} tabIndex={-1} role="status" aria-live="polite" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 220, damping: 22 }}
      className="rounded-3xl border-[1.5px] border-charcoal bg-cream-soft p-8 text-center shadow-offset outline-none md:p-12">
      <motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", delay: 0.1 }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-orange text-charcoal">
        <CheckCircle2 className="h-8 w-8" aria-hidden />
      </motion.span>
      <h3 className="mx-auto mt-6 max-w-md font-display text-[26px] font-extrabold leading-tight md:text-[30px]">Thank You! Your Enquiry Has Been Received.</h3>
      <p className="mx-auto mt-4 max-w-md text-[16px] leading-relaxed text-muted">
        Thank you for reaching out to NewFrame Agency. We have received your details and will review your requirements. Our team will get in touch with you shortly.
      </p>
      <div className="mt-8 flex justify-center"><Button href="/" onClick={onDone}>Back to Home</Button></div>
    </motion.div>
  );
}
