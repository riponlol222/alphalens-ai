"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { SITE_META } from "@/data/site";

export function EarlyAccessForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Quantitative Researcher");
  const [interest, setInterest] = useState("Research & Backtesting Alpha");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [brief, setBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes("@")) {
      setError("Please enter your name and a valid email address.");
      return;
    }
    setError(null);
    const formatted = [
      "AlphaLens AI — Pre-launch Early Access Inquiry",
      `Date: ${new Date().toISOString().slice(0, 10)}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Profile: ${role}`,
      `Primary interest: ${interest}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
      "",
      "Note: Generated locally in browser while backend intake API is pending deployment.",
    ]
      .filter(Boolean)
      .join("\n");
    setBrief(formatted);
    setCopied(false);
  }

  async function handleCopy() {
    if (!brief) return;
    await navigator.clipboard.writeText(brief);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="border border-border bg-paper rounded-[2px]">
      <div className="px-5 py-4 bg-alabaster border-b border-border">
        <h2 className="text-[16px] font-semibold text-ink">Early access inquiry builder</h2>
        <p className="mt-1 text-[13px] text-ink-muted">
          Prepare a structured inquiry below to copy or send directly to{" "}
          <a href={`mailto:${SITE_META.email}`} className="text-navy editorial-link">
            {SITE_META.email}
          </a>{" "}
          while automated backend intake is pending deployment.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ea-name" className="block font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-1.5">
              Full name *
            </label>
            <input
              id="ea-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3 py-2 text-sm border border-border rounded-[2px] bg-paper text-ink focus:border-navy focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="ea-email" className="block font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-1.5">
              Email address *
            </label>
            <input
              id="ea-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@organization.com"
              className="w-full px-3 py-2 text-sm border border-border rounded-[2px] bg-paper text-ink focus:border-navy focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ea-role" className="block font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-1.5">
              Role / Organization type
            </label>
            <select
              id="ea-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-border rounded-[2px] bg-paper text-ink focus:border-navy focus:outline-none"
            >
              <option>Quantitative Researcher</option>
              <option>Independent Developer / API User</option>
              <option>Asset Manager / Family Office</option>
              <option>Cloud / AWS Startup Reviewer</option>
              <option>Academic / Collaborator</option>
            </select>
          </div>
          <div>
            <label htmlFor="ea-interest" className="block font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-1.5">
              Primary interest
            </label>
            <select
              id="ea-interest"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-border rounded-[2px] bg-paper text-ink focus:border-navy focus:outline-none"
            >
              <option>Research & Backtesting Alpha</option>
              <option>Quant-1 Model Evaluation Cards</option>
              <option>Developer REST API Preview</option>
              <option>Risk Analytics Workspace</option>
              <option>Infrastructure & Partnership Inquiry</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="ea-notes" className="block font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mb-1.5">
            Research use case (optional)
          </label>
          <textarea
            id="ea-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Describe datasets, horizons, or evaluation criteria relevant to your workflow."
            className="w-full px-3 py-2 text-sm border border-border rounded-[2px] bg-paper text-ink focus:border-navy focus:outline-none"
          />
        </div>

        {error && (
          <p role="alert" className="text-[13px] text-amber bg-amber-soft border border-[#e3d1b2] px-3 py-2 rounded-[2px]">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium bg-navy text-paper hover:bg-navy-hover transition-colors rounded-[2px]"
        >
          Prepare inquiry brief
        </button>

        {brief && (
          <div className="border border-border bg-alabaster p-4 rounded-[2px] space-y-3" role="status">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                Ready to send — generated locally in browser
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${SITE_META.email}?subject=${encodeURIComponent(
                    `AlphaLens AI Early Access — ${interest}`
                  )}&body=${encodeURIComponent(brief)}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] bg-navy text-paper hover:bg-navy-hover rounded-[2px]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Open in email
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] border border-border bg-paper text-ink hover:border-navy rounded-[2px]"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-forest" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy brief"}
                </button>
              </div>
            </div>
            <pre className="text-[12px] font-mono leading-[1.6] text-ink-secondary whitespace-pre-wrap bg-paper border border-border-subtle p-3">
              {brief}
            </pre>
          </div>
        )}
      </form>
    </div>
  );
}
