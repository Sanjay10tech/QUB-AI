"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { BUDGETS, validateContact, type ContactErrors, type ContactField } from "@/lib/validation";

type Status = "idle" | "submitting" | "success" | "error";

const empty = { name: "", email: "", company: "", budget: "", message: "", website: "" };
const ORDER: ContactField[] = ["name", "email", "company", "budget", "message"];

const fieldBase =
  "w-full rounded-xl border bg-cream-50 px-4 py-3.5 text-[15px] text-ink-cream placeholder:text-ink-cream/65 transition-[border-color,box-shadow] duration-200 focus:border-gold-600 focus:outline-none focus:ring-4 focus:ring-gold-600/25";

type FieldInfo = { id: ContactField; label: string; optional: boolean; err?: string };

function Label({ f }: { f: FieldInfo }) {
  return (
    <label htmlFor={`contact-${f.id}`} className="mono-label mb-2 flex items-center justify-between text-ink-cream/70">
      {f.label}
      {f.optional && <span className="text-ink-cream/70">Optional</span>}
    </label>
  );
}

function Err({ f }: { f: FieldInfo }) {
  if (!f.err) return null;
  return (
    <p id={`contact-${f.id}-error`} role="alert" className="mt-2 flex items-start gap-1.5 text-[13px] text-red-700">
      <AlertCircle aria-hidden className="mt-0.5 size-3.5 shrink-0" />
      {f.err}
    </p>
  );
}

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const validateField = (field: ContactField, next = values) => {
    const result = validateContact(next);
    setErrors((prev) => {
      const copy = { ...prev };
      if (result.ok || !result.errors[field]) delete copy[field];
      else copy[field] = result.errors[field];
      return copy;
    });
  };

  const onChange = (field: keyof typeof empty) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    if (field !== "website" && errors[field as ContactField]) validateField(field as ContactField, next);
  };

  const focusFirst = (errs: ContactErrors) => {
    const first = ORDER.find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    const result = validateContact(values);
    if (!result.ok) {
      setErrors(result.errors);
      setStatus("idle");
      focusFirst(result.errors);
      return;
    }
    setErrors({});
    setServerMessage("");
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setStatus("success");
        return;
      }
      if (res.status === 422) {
        const data = (await res.json()) as { errors?: ContactErrors };
        if (data.errors) {
          setErrors(data.errors);
          setStatus("idle");
          focusFirst(data.errors);
          return;
        }
      }
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      setServerMessage(data.message ?? "Something went wrong on our side. Please try again.");
      setStatus("error");
    } catch {
      setServerMessage("We could not reach the server. Check your connection and try again.");
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setStatus("idle");
  };

  // Rendered in both states at the same position so the region exists before its text changes.
  const live = (
    <p role="status" aria-live="polite" className="sr-only">
      {status === "success" ? "Enquiry validated, but not delivered." : ""}
    </p>
  );

  if (status === "success") {
    return (
      <div>
        {live}
        <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-full bg-glow/15 text-glow-deep">
            <CheckCircle2 aria-hidden className="size-7" />
          </span>
          <h3 ref={successRef} tabIndex={-1} className="text-2xl font-medium tracking-tight">
            Enquiry validated.
          </h3>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink-cream/70">
            This form is not currently connected to an inbox, so your enquiry was not delivered.
          </p>
          <Button variant="dark" onClick={reset} className="mt-2">
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  const field = (id: ContactField, label: string, optional = false) => {
    const err = errors[id];
    return {
      id,
      label,
      optional,
      err,
      props: {
        id: `contact-${id}`,
        name: id,
        required: !optional,
        "aria-required": !optional,
        "aria-invalid": err ? (true as const) : undefined,
        "aria-describedby": err ? `contact-${id}-error` : undefined,
        onBlur: () => (id === "company" && !values.company ? undefined : validateField(id)),
        className: cn(fieldBase, err ? "border-red-600/70" : "border-cream-200"),
      },
    };
  };

  const name = field("name", "Your name");
  const email = field("email", "Work email");
  const company = field("company", "Company", true);
  const budget = field("budget", "Budget range");
  const message = field("message", "Tell us about your project");

  return (
    <div>
    {live}
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Contact form" className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label f={name} />
          <input {...name.props} type="text" autoComplete="name" maxLength={80} placeholder="Ada Lovelace" value={values.name} onChange={onChange("name")} />
          <Err f={name} />
        </div>
        <div>
          <Label f={email} />
          <input {...email.props} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} maxLength={254} placeholder="ada@company.com" value={values.email} onChange={onChange("email")} />
          <Err f={email} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label f={company} />
          <input {...company.props} type="text" autoComplete="organization" maxLength={100} placeholder="Analytical Engines Ltd" value={values.company} onChange={onChange("company")} />
          <Err f={company} />
        </div>
        <div>
          <Label f={budget} />
          <select {...budget.props} value={values.budget} onChange={onChange("budget")}>
            <option value="" disabled>
              Select a range
            </option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <Err f={budget} />
        </div>
      </div>
      <div>
        <Label f={message} />
        <textarea {...message.props} rows={6} maxLength={3000} placeholder="What are you building, and what does success look like?" value={values.message} onChange={onChange("message")} />
        <Err f={message} />
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange("website")} />
      </div>

      <div aria-live="polite">
        {status === "error" && (
          <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-600/30 bg-red-50 px-4 py-3 text-[14px] text-red-800">
            <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
            {serverMessage}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="dark" disabled={status === "submitting"} arrow={status !== "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" />
              Sending
            </>
          ) : status === "error" ? (
            "Try again"
          ) : (
            "Send message"
          )}
        </Button>
        <p className="text-[13px] text-ink-cream/70">We only use your details to reply to this enquiry.</p>
      </div>
    </form>
    </div>
  );
}
