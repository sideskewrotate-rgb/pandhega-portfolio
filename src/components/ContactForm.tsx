"use client";

import { useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";

const PROJECT_TYPES = [
  "Business Systems (CRM / Dashboard / Reporting)",
  "AI & Workflow Automation",
  "Technical / Engineering Tooling",
  "Consulting / Architecture Assessment",
  "Other",
] as const;

const DIRECT_EMAIL = "contactme@hirganov.my.id";

interface FormState {
  name: string;
  company: string;
  email: string;
  projectType: string;
  problem: string;
  outcome: string;
  website: string; // honeypot
}

const INITIAL_STATE: FormState = {
  name: "",
  company: "",
  email: "",
  projectType: PROJECT_TYPES[0],
  problem: "",
  outcome: "",
  website: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [error, setError] = useState<string | null>(null);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function buildSummary() {
    return [
      `Name: ${form.name.trim()}`,
      `Company: ${form.company.trim() || "Not specified"}`,
      `Email: ${form.email.trim()}`,
      `Project Type: ${form.projectType}`,
      "",
      "Problem Description:",
      form.problem.trim(),
      "",
      "Expected Outcome:",
      form.outcome.trim() || "To be discussed",
    ].join("\n");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    // Honeypot spam check
    if (form.website.trim() !== "") {
      return;
    }

    if (!form.name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (form.problem.trim().length < 15) {
      setError("Please describe the problem or workflow challenge (at least 15 characters).");
      return;
    }

    const subject = encodeURIComponent(
      `[Hirganov Inquiry] ${form.projectType} — ${form.company.trim() || form.name.trim()}`
    );
    const body = encodeURIComponent(buildSummary());
    const mailtoUrl = `mailto:${DIRECT_EMAIL}?subject=${subject}&body=${body}`;

    setPreparedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(buildSummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError("Could not copy automatically. Please use the email button instead.");
    }
  }

  const inputClasses =
    "mt-1.5 w-full rounded-sm border border-[#363B42] bg-[#17191C] px-3.5 py-2.5 text-sm text-[#D8DEE5] placeholder:text-[#828B96] focus:border-[#F28C28] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-[#363B42] bg-[#24282D] p-6 sm:p-8"
    >
      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="inquiry-website">Website</label>
        <input
          id="inquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-name"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#AEB5BD]"
          >
            Name <span className="text-[#F28C28]">*</span>
          </label>
          <input
            id="inquiry-name"
            type="text"
            required
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClasses}
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-company"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#AEB5BD]"
          >
            Company / Organization
          </label>
          <input
            id="inquiry-company"
            type="text"
            placeholder="Company name (optional)"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className={inputClasses}
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-email"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#AEB5BD]"
          >
            Email <span className="text-[#F28C28]">*</span>
          </label>
          <input
            id="inquiry-email"
            type="email"
            required
            placeholder="name@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClasses}
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-type"
            className="block font-mono text-[11px] uppercase tracking-wider text-[#AEB5BD]"
          >
            Project Type
          </label>
          <select
            id="inquiry-type"
            value={form.projectType}
            onChange={(e) => setForm({ ...form, projectType: e.target.value })}
            className={inputClasses}
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="inquiry-problem"
          className="block font-mono text-[11px] uppercase tracking-wider text-[#AEB5BD]"
        >
          Problem Description <span className="text-[#F28C28]">*</span>
        </label>
        <textarea
          id="inquiry-problem"
          rows={4}
          required
          placeholder="What workflow, operational bottleneck, or technical challenge are you trying to solve?"
          value={form.problem}
          onChange={(e) => setForm({ ...form, problem: e.target.value })}
          className={inputClasses}
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="inquiry-outcome"
          className="block font-mono text-[11px] uppercase tracking-wider text-[#AEB5BD]"
        >
          Expected Outcome
        </label>
        <textarea
          id="inquiry-outcome"
          rows={2}
          placeholder="What does a practical working result look like for your team?"
          value={form.outcome}
          onChange={(e) => setForm({ ...form, outcome: e.target.value })}
          className={inputClasses}
        />
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-sm border border-[#E45858]/40 bg-[#E45858]/10 px-3.5 py-2.5 text-xs text-[#E45858]"
        >
          {error}
        </p>
      )}

      {preparedMailto && (
        <div
          role="status"
          className="mt-4 rounded-sm border border-[#34C759]/35 bg-[#34C759]/10 px-4 py-3 text-xs text-[#D8DEE5]"
        >
          <p className="font-medium text-[#34C759]">
            Email draft prepared for {DIRECT_EMAIL}.
          </p>
          <p className="mt-1 text-[#AEB5BD]">
            Your mail client should open with this inquiry pre-filled. If it did
            not open automatically, use{" "}
            <a
              href={preparedMailto}
              className="text-[#F28C28] underline underline-offset-2"
            >
              open email draft
            </a>{" "}
            or copy the summary below.
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-sm bg-[#F28C28] px-5 py-2.5 text-sm font-semibold text-[#17191C] transition-colors hover:bg-[#ff9d3d]"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Discuss a Project</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-sm border border-[#363B42] bg-[#1D2024] px-4 py-2.5 font-mono text-xs text-[#D8DEE5] transition-colors hover:border-[#F28C28]/60"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#34C759]" aria-hidden="true" />
                <span>Copied Summary</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#AEB5BD]" aria-hidden="true" />
                <span>Copy Inquiry</span>
              </>
            )}
          </button>
        </div>

        <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#828B96]">
          <Mail className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden="true" />
          <span>Sends via your email client to {DIRECT_EMAIL}</span>
        </p>
      </div>
    </form>
  );
}
