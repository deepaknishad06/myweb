"use client";

import { FormEvent, useState } from "react";
import { brand } from "@/lib/brand-config";

const budgets = [
  { value: "under-50k", label: "Under ₹50K" },
  { value: "50k-1l", label: "₹50K–₹1L" },
  { value: "1l-3l", label: "₹1L–₹3L" },
  { value: "3l+", label: "₹3L+" },
] as const;

type Status = { kind: "idle" | "sending" | "success" | "error"; message: string };

export function ContactForm() {
  const [budgetIndex, setBudgetIndex] = useState(1);
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus({ kind: "sending", message: "Sending your note..." });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          project: data.get("project"),
          budget: budgets[budgetIndex].value,
          website: data.get("website"),
        }),
      });
      const result: { message?: string } = await response.json();
      if (!response.ok) throw new Error(result.message ?? "We couldn't send that just now.");
      setStatus({
        kind: "success",
        message: "Lovely. Your note is on its way — we’ll be in touch soon.",
      });
      form.reset();
      setBudgetIndex(1);
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : `Something went wrong. Please email ${brand.email}.`,
      });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          <span>Your name</span>
          <input
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            placeholder="What should we call you?"
          />
        </label>
        <label>
          <span>Email address</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@somewhere.com"
          />
        </label>
      </div>
      <label>
        <span>A little about your project</span>
        <textarea
          name="project"
          required
          minLength={10}
          maxLength={3000}
          rows={3}
          placeholder="The big idea, the tricky bit, the thing you're excited about..."
        />
      </label>
      <label className="budget-label">
        <span>Where are you thinking for investment?</span>
        <span className="budget-selected" aria-live="polite">
          {budgets[budgetIndex].label}
        </span>
      </label>
      <input
        className="budget-range"
        type="range"
        min="0"
        max={budgets.length - 1}
        step="1"
        value={budgetIndex}
        aria-label="Project budget range"
        aria-valuetext={budgets[budgetIndex].label}
        onChange={(event) => setBudgetIndex(Number(event.target.value))}
      />
      <div className="budget-ticks" aria-hidden="true">
        {budgets.map((budget) => (
          <span key={budget.value}>{budget.label}</span>
        ))}
      </div>
      <label className="honeypot" aria-hidden="true" tabIndex={-1}>
        <span>Website</span>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="form-submit-row">
        <button className="button button-light" type="submit" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending..." : "Send your note"}{" "}
          <span aria-hidden="true">↗</span>
        </button>
        <p className={`form-status form-status-${status.kind}`} role="status" aria-live="polite">
          {status.message}
        </p>
      </div>
      <p className="form-privacy">Your details stay with us. No spam, no fuss.</p>
    </form>
  );
}
