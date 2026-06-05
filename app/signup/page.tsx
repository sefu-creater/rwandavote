import { ArrowLeft, BadgeCheck, CheckCircle2, LockKeyhole, ShieldCheck } from "lucide-react";
import { SignupForm } from "@/components/SignupForm";

const benefits = [
  "Choose your own voting website address",
  "Register organization, contact, and login details",
  "Protect signup with a challenge and terms acceptance",
  "Get a workspace URL after the account is created"
];

export const metadata = {
  title: "Sign Up | RwandaVote",
  description: "Create a free RwandaVote workspace for online election setup."
};

export default function SignupPage() {
  return (
    <main className="signup-page">
      <section className="signup-hero">
        <div className="signup-brand-row">
          <a className="brand" href="/" aria-label="RwandaVote home">
            <span className="brand-mark" aria-hidden="true">
              <span className="sun-dot" />
            </span>
            <span>
              RwandaVote
              <small>Election Cloud</small>
            </span>
          </a>
          <a className="back-link" href="/">
            <ArrowLeft size={17} />
            Back home
          </a>
        </div>

        <div className="signup-grid">
          <div className="signup-copy">
            <span className="eyebrow">
              <ShieldCheck size={17} />
              Start secure voting
            </span>
            <h2>Create your election workspace step by step.</h2>
            <p>
              This signup follows the same structure you requested: organization,
              contact information, login details, challenge response, and terms.
            </p>
            <ul className="signup-benefits">
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <CheckCircle2 size={18} />
                  {benefit}
                </li>
              ))}
            </ul>
            <div className="signup-proof">
              <div>
                <BadgeCheck size={22} />
                <strong>One voter, one ballot</strong>
                <span>Designed for controlled eligibility and reliable audit trails.</span>
              </div>
              <div>
                <LockKeyhole size={22} />
                <strong>Private by design</strong>
                <span>Separates voter identity from ballot choice in the demo flow.</span>
              </div>
            </div>
          </div>

          <SignupForm />
        </div>
      </section>
    </main>
  );
}
