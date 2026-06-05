"use client";

import { useEffect, useState } from "react";
import { Calculator, Check, Loader2 } from "lucide-react";
import type { EstimateResult } from "@/lib/pricing";

type EstimateState = {
  voters: number;
  managed: boolean;
  telephone: boolean;
  paper: boolean;
  nominations: boolean;
  annual: boolean;
};

const initialState: EstimateState = {
  voters: 1200,
  managed: false,
  telephone: false,
  paper: false,
  nominations: true,
  annual: false
};

export function PricingEstimator() {
  const [form, setForm] = useState(initialState);
  const [estimate, setEstimate] = useState<EstimateResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    fetch("/api/estimate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
      signal: controller.signal
    })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Estimate failed");
        }
        setEstimate(data);
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [form]);

  const update = <K extends keyof EstimateState>(key: K, value: EstimateState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="estimator">
      <div className="estimator-controls">
        <label>
          Eligible voters
          <input
            type="number"
            min="1"
            max="500000"
            value={form.voters}
            onChange={(event) => update("voters", Number(event.target.value))}
          />
        </label>

        <div className="switch-grid">
          {[
            ["managed", "Managed service"],
            ["telephone", "Telephone voting"],
            ["paper", "Paper ballots"],
            ["nominations", "Nominations"],
            ["annual", "Annual plan"]
          ].map(([key, label]) => (
            <label className="check-option" key={key}>
              <input
                type="checkbox"
                checked={Boolean(form[key as keyof EstimateState])}
                onChange={(event) =>
                  update(key as keyof EstimateState, event.target.checked as never)
                }
              />
              <span>
                <Check size={15} />
              </span>
              {label}
            </label>
          ))}
        </div>
      </div>

      <div className="estimate-result">
        <span className="eyebrow">
          <Calculator size={16} />
          Live API estimate
        </span>
        {loading ? (
          <p className="loading">
            <Loader2 size={18} />
            Calculating
          </p>
        ) : error ? (
          <p className="form-error">{error}</p>
        ) : estimate ? (
          <>
            <h3>{estimate.plan}</h3>
            <div className="price-band">
              ${estimate.low.toLocaleString()} - ${estimate.high.toLocaleString()}
            </div>
            <p>{estimate.note}</p>
            <ul className="line-items">
              {estimate.lineItems.map((item) => (
                <li key={item.label}>
                  <span>{item.label}</span>
                  <strong>${item.amount.toLocaleString()}</strong>
                </li>
              ))}
              {estimate.recurringSavings > 0 ? (
                <li>
                  <span>Recurring election savings</span>
                  <strong>-${estimate.recurringSavings.toLocaleString()}</strong>
                </li>
              ) : null}
            </ul>
          </>
        ) : null}
      </div>
    </div>
  );
}
