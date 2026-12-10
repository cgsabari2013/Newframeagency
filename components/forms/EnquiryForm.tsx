"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId, useState, type FormEvent } from "react";
import { CheckCircle2, AlertTriangle, Send, Loader2 } from "lucide-react";
import { submitEnquiry, type SubmitResult } from "@/lib/submit";
import { Button } from "../ui/Button";
import { WhatsAppIcon } from "../ui/BrandIcons";

export type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "date" | "textarea";
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  placeholder?: string;
  full?: boolean;
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^\+?[\d\s()-]{8,18}$/;

function validate(f: Field, v: string): string {
  const val = v.trim();
  if (f.required && !val) return `Please enter your ${f.label.toLowerCase()}.`;
  if (!val) return "";
  if (f.type === "email" && !emailRe.test(val)) return "Please enter a valid email address.";
  if (f.type === "tel" && (!phoneRe.test(val) || val.replace(/\D/g, "").length < 8)) return "Please enter a valid phone number, including country code if outside India.";
  if (f.type === "date") {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const [y, m, d] = val.split("-").map(Number);
    if (new Date(y, m - 1, d) < today) return "Please choose today or a future date.";
  }
  if (f.type === "textarea" && f.required && val.length < 10) return "A little more detail helps us prepare — at least 10 characters.";
  return "";
}

export function EnquiryForm({ fields, formName, submitLabel, tone = "light", preselect, note, successNote }: {
  fields: Field[]; formName: string; submitLabel: string; tone?: "light" | "dark"; preselect?: { field: string; param: string; map?: (v: string) => string | undefined }; note?: string; successNote: string;
}) {
  const uid = useId();
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(fields.map((f) => [f.name, ""])));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [minDate, setMinDate] = useState<string>();
  const [hp, setHp] = useState("");

  useEffect(() => {
    const d = new Date();
    setMinDate(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
    if (preselect) {
      const raw = new URLSearchParams(window.location.search).get(preselect.param);
      const v = raw ? (preselect.map ? preselect.map(raw) : raw) : undefined;
      if (v) setValues((s) => ({ ...s, [preselect.field]: v }));
    }
  }, [preselect]);

  const set = (name: string, v: string) => {
    setValues((s) => ({ ...s, [name]: v }));
    if (touched[name]) setErrors((e) => ({ ...e, [name]: validate(fields.find((f) => f.name === name)!, v) }));
  };
  const blur = (f: Field) => { setTouched((t) => ({ ...t, [f.name]: true })); setErrors((e) => ({ ...e, [f.name]: validate(f, values[f.name]) })); };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (hp) return; // bot
    const errs = Object.fromEntries(fields.map((f) => [f.name, validate(f, values[f.name])]));
    setErrors(errs);
    setTouched(Object.fromEntries(fields.map((f) => [f.name, true])));
    const first = fields.find((f) => errs[f.name]);
    if (first) { document.getElementById(`${uid}-${first.name}`)?.focus(); return; }
    setBusy(true);
    const labels = Object.fromEntries(fields.map((f) => [f.name, f.label]));
    const r = await submitEnquiry(formName, values, labels);
    setBusy(false);
    setResult(r);
  };

  const dark = tone === "dark";
  const labelCls = `mb-1.5 block text-[14px] font-semibold ${dark ? "text-cream/85" : "text-charcoal"}`;

  if (result) return <ResultPanel result={result} name={values.name || values.fullName || ""} successNote={successNote} onReset={() => { setResult(null); }} dark={dark} />;

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-label={formName}>
      {fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const err = touched[f.name] && errors[f.name];
        const common = {
          id, name: f.name, value: values[f.name], required: f.required, autoComplete: f.autoComplete,
          "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-err` : undefined,
          onBlur: () => blur(f), className: "field",
        } as const;
        return (
          <div key={f.name} className={f.full || f.type === "textarea" ? "sm:col-span-2" : ""}>
            <label htmlFor={id} className={labelCls}>{f.label}{f.required && <span className="text-burgundy-rich" aria-hidden> *</span>}</label>
            {f.type === "select" ? (
              <select {...common} onChange={(e) => set(f.name, e.target.value)} className={`field appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='14'%20height='14'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230A0A0A'%20stroke-width='2.5'%3E%3Cpath%20d='m6%209%206%206%206-6'/%3E%3C/svg%3E")] bg-[right_1rem_center] bg-no-repeat pr-10 ${values[f.name] ? "" : "text-muted"}`}>
                <option value="">Select an option</option>
                {f.options!.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : f.type === "textarea" ? (
              <textarea {...common} rows={4} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} className="field resize-y" />
            ) : (
              <input {...common} type={f.type} min={f.type === "date" ? minDate : undefined} placeholder={f.placeholder} inputMode={f.type === "tel" ? "tel" : undefined} onChange={(e) => set(f.name, e.target.value)} />
            )}
            <AnimatePresence>
              {err && (
                <motion.p id={`${id}-err`} role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`mt-1.5 text-[13.5px] font-medium ${dark ? "text-orange-glow" : "text-burgundy-rich"}`}>
                  {err}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        );
      })}
      <div className="hidden" aria-hidden><label>Leave empty<input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label></div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        {note && <p className={`text-[13.5px] leading-snug ${dark ? "text-cream/60" : "text-muted"}`}>{note}</p>}
        <Button type="submit" size="lg" disabled={busy} className="shrink-0" icon={busy ? <Loader2 className="h-[18px] w-[18px] animate-spin" /> : <Send className="h-[17px] w-[17px]" />}>
          {busy ? "Sending…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}

function ResultPanel({ result, name, successNote, onReset, dark }: { result: SubmitResult; name: string; successNote: string; onReset: () => void; dark: boolean }) {
  const first = name.trim().split(" ")[0];
  return (
    <motion.div role="status" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 220, damping: 22 }}
      className={`rounded-3xl border-[1.5px] p-8 text-center md:p-10 ${dark ? "border-cream/15 bg-white/5 text-cream" : "border-charcoal bg-cream-soft shadow-offset"}`}>
      {result.status === "sent" ? (
        <>
          <motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", delay: 0.1 }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-orange text-charcoal"><CheckCircle2 className="h-8 w-8" /></motion.span>
          <h3 className={`mt-5 font-display text-[26px] font-extrabold ${dark ? "!text-cream" : ""}`}>Thank you{first ? `, ${first}` : ""}!</h3>
          <p className={`mx-auto mt-3 max-w-md ${dark ? "text-cream/75" : "text-muted"}`}>Your message has reached the NewFrame team. {successNote}</p>
        </>
      ) : (
        <>
          <span className={`mx-auto grid h-16 w-16 place-items-center rounded-full ${result.status === "error" ? "bg-burgundy text-cream" : "bg-[#25D366] text-white"}`}>
            {result.status === "error" ? <AlertTriangle className="h-8 w-8" /> : <WhatsAppIcon className="h-8 w-8" />}
          </span>
          <h3 className={`mt-5 font-display text-[26px] font-extrabold ${dark ? "!text-cream" : ""}`}>{result.status === "error" ? "Something went wrong" : "One last step"}</h3>
          <p className={`mx-auto mt-3 max-w-md ${dark ? "text-cream/75" : "text-muted"}`}>
            {result.status === "error"
              ? "We couldn't deliver your message just now, and it has not been sent. Please send it to us on WhatsApp instead — your details are already filled in."
              : "Online form delivery isn't switched on yet, so your details have not been sent. Tap below to send them to NewFrame on WhatsApp — the message is ready to go."}
          </p>
          <div className="mt-7 flex justify-center">
            <Button href={result.url} external icon={<WhatsAppIcon className="h-[18px] w-[18px]" />}>Send on WhatsApp</Button>
          </div>
        </>
      )}
      <button type="button" onClick={onReset} className={`mt-6 text-[14px] font-semibold underline underline-offset-4 ${dark ? "text-cream/70" : "text-burgundy"}`}>Edit my details</button>
    </motion.div>
  );
}
