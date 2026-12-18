"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) {
      setStatus("error");
      setFeedback("Please enter your work email address.");
      return;
    }
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus("success");
        setFeedback(data.message);
        setEmail("");
      } else {
        setStatus("error");
        setFeedback(data.message || "Unable to register subscription right now.");
      }
    } catch {
      setStatus("error");
      setFeedback("Network error occurred. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-5 max-w-sm">
      <label htmlFor="footer-newsletter-email" className="sr-only">
        Work email for Insights updates
      </label>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />
      <div className="flex">
        <input
          id="footer-newsletter-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work email for insights"
          disabled={status === "loading"}
          className="w-full min-w-0 rounded-l-[4px] border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-axon-blue focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex shrink-0 items-center justify-center rounded-r-[4px] bg-axon-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-axon-blue-dark disabled:opacity-60"
          aria-label="Subscribe to Insights"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {feedback ? (
        <p
          role="status"
          className={`mt-2.5 flex items-start gap-2 text-xs leading-relaxed ${
            status === "success" ? "text-emerald-300" : "text-amber-200"
          }`}
        >
          {status === "success" ? (
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{feedback}</span>
        </p>
      ) : null}
    </form>
  );
}
