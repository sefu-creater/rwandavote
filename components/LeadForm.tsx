"use client";

import { FormEvent, useState } from "react";
import { Loader2, MailCheck, Send } from "lucide-react";

type LeadSuccess = {
  leadId: string;
  estimate: {
    plan: string;
    low: number;
    high: number;
  };
  nextStep: string;
};

export function LeadForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<LeadSuccess | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setLoading(true);
    setError("");
    setSuccess(null);

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();

    if (!response.ok) {
      setError(data.error || "Please check the form.");
    } else {
      setSuccess(data);
      form.reset();
    }
    setLoading(false);
  }

  return (
    <form className="lead-form" id="contact" onSubmit={submit}>
      <span className="eyebrow">
        <MailCheck size={16} />
        Contact sales
      </span>
      <h2>Plan your next election</h2>
      <div className="form-row">
        <label>
          Name
          <input name="name" placeholder="Jordan Lee" required />
        </label>
        <label>
          Work email
          <input name="email" type="email" placeholder="jordan@example.org" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Organization
          <input name="organization" placeholder="Member Association" required />
        </label>
        <label>
          Eligible voters
          <input name="voters" type="number" min="1" defaultValue="1200" required />
        </label>
      </div>
      <label>
        Election type
        <select name="need" defaultValue="Online voting">
          <option>Online voting</option>
          <option>Managed election</option>
          <option>Telephone voting</option>
          <option>Paper ballots</option>
          <option>Hybrid election</option>
        </select>
      </label>
      <label>
        Notes
        <textarea
          name="message"
          rows={4}
          placeholder="Timeline, voter groups, authentication needs, or reporting requirements"
        />
      </label>
      <button className="primary-button" type="submit" disabled={loading}>
        {loading ? <Loader2 size={18} /> : <Send size={18} />}
        Submit request
      </button>
      {error ? <p className="form-error">{error}</p> : null}
      {success ? (
        <div className="form-success">
          <strong>Request {success.leadId} received.</strong>
          <span>
            {success.estimate.plan}: ${success.estimate.low.toLocaleString()} - $
            {success.estimate.high.toLocaleString()}
          </span>
          <span>{success.nextStep}</span>
        </div>
      ) : null}
    </form>
  );
}
