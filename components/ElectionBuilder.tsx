"use client";

import { FormEvent, useState } from "react";
import { CalendarClock, CheckCircle2, Loader2, Vote } from "lucide-react";

type DemoResponse = {
  ok: boolean;
  election: {
    id: string;
    name: string;
    voters: number;
    questions: number;
    closesAt: string;
    portal: string;
    receiptPrefix: string;
  };
  checklist: string[];
};

export function ElectionBuilder() {
  const [name, setName] = useState("Board election 2026");
  const [voters, setVoters] = useState(840);
  const [questions, setQuestions] = useState(3);
  const [closeInDays, setCloseInDays] = useState(21);
  const [result, setResult] = useState<DemoResponse | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    const response = await fetch("/api/elections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, voters, questions, closeInDays })
    });
    const data = await response.json();

    if (!response.ok) {
      setError(data.error || "Could not create demo election.");
    } else {
      setResult(data);
    }
    setLoading(false);
  }

  return (
    <div className="builder" id="demo">
      <form onSubmit={submit} className="builder-form">
        <span className="eyebrow">
          <Vote size={16} />
          Demo election
        </span>
        <h3>Create a sandbox election</h3>
        <label>
          Election name
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <div className="form-row">
          <label>
            Voters
            <input
              type="number"
              min="1"
              max="500000"
              value={voters}
              onChange={(event) => setVoters(Number(event.target.value))}
            />
          </label>
          <label>
            Questions
            <input
              type="number"
              min="1"
              max="20"
              value={questions}
              onChange={(event) => setQuestions(Number(event.target.value))}
            />
          </label>
        </div>
        <label>
          Voting window
          <select
            value={closeInDays}
            onChange={(event) => setCloseInDays(Number(event.target.value))}
          >
            <option value={7}>7 days</option>
            <option value={14}>14 days</option>
            <option value={21}>21 days</option>
            <option value={45}>45 days</option>
          </select>
        </label>
        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? <Loader2 size={18} /> : <CalendarClock size={18} />}
          Create demo
        </button>
        {error ? <p className="form-error">{error}</p> : null}
      </form>

      <div className="builder-output">
        {result ? (
          <>
            <span className="status-pill">Ready</span>
            <h3>{result.election.name}</h3>
            <dl>
              <div>
                <dt>Portal</dt>
                <dd>{result.election.portal}</dd>
              </div>
              <div>
                <dt>Receipt prefix</dt>
                <dd>{result.election.receiptPrefix}</dd>
              </div>
              <div>
                <dt>Closes</dt>
                <dd>{new Date(result.election.closesAt).toLocaleDateString()}</dd>
              </div>
            </dl>
            <ul>
              {result.checklist.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} />
                  {item}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <span className="status-pill muted">Awaiting details</span>
            <h3>Configured elections return a portal, receipt prefix, and launch checklist.</h3>
            <p>
              This is backed by a Next.js route handler, so the page is more than static
              marketing.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
