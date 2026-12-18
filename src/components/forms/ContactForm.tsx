"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  COUNTRY_OPTIONS,
  ORGANISATION_TYPE_OPTIONS,
  SERVICE_INTEREST_OPTIONS,
  contactFormSchema,
} from "@/lib/validation";

interface ContactFormProps {
  defaultService?: string;
}

type FieldErrors = Partial<Record<string, string[]>>;

export function ContactForm({ defaultService = "" }: ContactFormProps) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    company: "",
    phone: "",
    country: "United Kingdom",
    organisationType: "Accounting Practice",
    serviceInterest: defaultService || "Accounting Outsourcing",
    message: "",
    consent: false,
    website: "",
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "delivered" | "unconfigured" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  function updateField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback("");

    const parsed = contactFormSchema.safeParse(form);
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields before submitting.");
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await response.json();

      if (response.ok && data.ok) {
        setStatus("delivered");
        setFeedback(
          data.message || "Thank you for your enquiry. Our team will respond within one working day."
        );
        setForm({
          fullName: "",
          email: "",
          company: "",
          phone: "",
          country: "United Kingdom",
          organisationType: "Accounting Practice",
          serviceInterest: defaultService || "Accounting Outsourcing",
          message: "",
          consent: false,
          website: "",
        });
        return;
      }

      if (data.mode === "not_configured") {
        setStatus("unconfigured");
        setFeedback(data.message);
        return;
      }

      if (data.errors) {
        setErrors(data.errors);
      }
      setStatus("error");
      setFeedback(data.message || "Unable to submit enquiry right now.");
    } catch {
      setStatus("error");
      setFeedback("A network issue occurred while submitting your enquiry. Please try again.");
    }
  }

  const inputBase =
    "mt-1.5 w-full rounded-[4px] border border-line-strong bg-white px-3.5 py-2.5 text-[14.5px] text-ink placeholder:text-slate-400 transition-colors focus:border-axon-blue focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[8px] border border-line bg-white p-6 shadow-[0_12px_36px_-18px_rgba(11,26,46,0.12)] sm:p-8"
    >
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={form.website}
        onChange={(e) => updateField("website", e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="mb-6">
        <h3 className="font-display text-xl font-bold text-navy-900">
          Tell us about your requirements
        </h3>
        <p className="mt-1.5 text-sm text-body">
          Share your priorities, preferred market and service scope. Fields marked{" "}
          <span className="text-axon-blue">*</span> are required.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-[13px] font-semibold text-navy-900">
            Full name <span className="text-axon-blue">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.fullName)}
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder="Jane Smith"
            className={inputBase}
          />
          {errors.fullName ? (
            <p className="mt-1 text-xs text-red-700">{errors.fullName[0]}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="block text-[13px] font-semibold text-navy-900">
            Work email <span className="text-axon-blue">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="jane@yourpractice.com"
            className={inputBase}
          />
          {errors.email ? (
            <p className="mt-1 text-xs text-red-700">{errors.email[0]}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="company" className="block text-[13px] font-semibold text-navy-900">
            Firm / company name <span className="text-axon-blue">*</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            required
            aria-invalid={Boolean(errors.company)}
            value={form.company}
            onChange={(e) => updateField("company", e.target.value)}
            placeholder="Your practice or organisation"
            className={inputBase}
          />
          {errors.company ? (
            <p className="mt-1 text-xs text-red-700">{errors.company[0]}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className="block text-[13px] font-semibold text-navy-900">
            Telephone <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="Include country code"
            className={inputBase}
          />
        </div>

        <div>
          <label htmlFor="country" className="block text-[13px] font-semibold text-navy-900">
            Country / region <span className="text-axon-blue">*</span>
          </label>
          <select
            id="country"
            name="country"
            required
            value={form.country}
            onChange={(e) => updateField("country", e.target.value)}
            className={inputBase}
          >
            {COUNTRY_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="organisationType" className="block text-[13px] font-semibold text-navy-900">
            Organisation type <span className="text-axon-blue">*</span>
          </label>
          <select
            id="organisationType"
            name="organisationType"
            required
            value={form.organisationType}
            onChange={(e) => updateField("organisationType", e.target.value)}
            className={inputBase}
          >
            {ORGANISATION_TYPE_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="serviceInterest" className="block text-[13px] font-semibold text-navy-900">
            Primary service interest <span className="text-axon-blue">*</span>
          </label>
          <select
            id="serviceInterest"
            name="serviceInterest"
            required
            value={form.serviceInterest}
            onChange={(e) => updateField("serviceInterest", e.target.value)}
            className={inputBase}
          >
            {SERVICE_INTEREST_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-[13px] font-semibold text-navy-900">
            How can we help? <span className="text-axon-blue">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            aria-invalid={Boolean(errors.message)}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder="Outline your current software, approximate workload, preferred start window or questions."
            className={inputBase}
          />
          {errors.message ? (
            <p className="mt-1 text-xs text-red-700">{errors.message[0]}</p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-[13.5px] leading-relaxed text-body">
            <input
              type="checkbox"
              name="consent"
              checked={form.consent}
              onChange={(e) => updateField("consent", e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-line-strong text-axon-blue accent-axon-blue"
            />
            <span>
              I agree that Axon Outsourcing may use these details to respond to my
              business enquiry in line with the{" "}
              <Link
                href="/legal/privacy-policy"
                className="font-medium text-axon-blue underline underline-offset-2"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.consent ? (
            <p className="mt-1 text-xs text-red-700">{errors.consent[0]}</p>
          ) : null}
        </div>
      </div>

      {feedback ? (
        <div
          role="status"
          className={`mt-5 flex items-start gap-2.5 rounded-[6px] border p-4 text-sm leading-relaxed ${
            status === "delivered"
              ? "border-axon-green/30 bg-axon-green-soft text-navy-900"
              : status === "unconfigured"
              ? "border-axon-blue/30 bg-axon-blue-soft text-navy-900"
              : "border-red-200 bg-red-50 text-red-900"
          }`}
        >
          {status === "delivered" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-axon-green-dark" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-axon-blue" aria-hidden="true" />
          )}
          <span>{feedback}</span>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-axon-blue px-6 py-3.5 font-display text-[15px] font-semibold text-white transition-colors hover:bg-axon-blue-dark disabled:opacity-65"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Validating &amp; sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send Enquiry
          </>
        )}
      </button>
    </form>
  );
}
