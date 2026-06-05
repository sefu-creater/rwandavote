"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Rocket } from "lucide-react";

type SignupSuccess = {
  accountId: string;
  workspace: string;
  username: string;
  nextStep: string;
  onboarding: string[];
};

export function SignupForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<SignupSuccess | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setLoading(true);
    setError("");
    setSuccess(null);

    const response = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();

    if (!response.ok) {
      setError(data.error || "Please check the signup form.");
    } else {
      setSuccess(data);
      form.reset();
    }

    setLoading(false);
  }

  return (
    <form className="signup-form stepped-signup" onSubmit={submit}>
      <span className="eyebrow">
        <Rocket size={16} />
        Create account
      </span>
      <h1>Sign up for RwandaVote</h1>

      <fieldset className="signup-step">
        <legend>Step 1. Your Organization</legend>
        <label>
          Voting Website
          <div className="website-field">
            <span>https://</span>
            <input name="votingWebsite" placeholder="your-organization" required />
            <span>.rwandavote.com</span>
          </div>
        </label>
        <label>
          Organization
          <input name="organization" placeholder="Your organization" required />
        </label>
        <label>
          Country
          <select name="country" defaultValue="Rwanda" required>
            <option>Rwanda</option>
            <option>Burundi</option>
            <option>Kenya</option>
            <option>Tanzania</option>
            <option>Uganda</option>
            <option>South Africa</option>
          </select>
        </label>
        <label>
          Address 1
          <input name="address1" placeholder="Street address" required />
        </label>
        <label>
          Address 2 <span className="optional">optional</span>
          <input name="address2" placeholder="Apartment, suite, building" />
        </label>
        <div className="form-row">
          <label>
            City
            <input name="city" placeholder="Kigali" required />
          </label>
          <label>
            State/Province
            <input name="stateProvince" placeholder="Kigali City" required />
          </label>
        </div>
        <div className="form-row">
          <label>
            Zip/Postal Code
            <input name="postalCode" placeholder="00000" required />
          </label>
          <label>
            Time Zone
            <select name="timeZone" defaultValue="(UTC+02:00) Africa/Johannesburg" required>
              <option>(UTC+02:00) Africa/Johannesburg</option>
              <option>(UTC+02:00) Africa/Kigali</option>
              <option>(UTC+03:00) Africa/Nairobi</option>
              <option>(UTC+00:00) UTC</option>
            </select>
          </label>
        </div>
      </fieldset>

      <fieldset className="signup-step">
        <legend>Step 2. Your Contact Info</legend>
        <label>
          Name
          <input name="name" placeholder="Your full name" required />
        </label>
        <div className="form-row">
          <label>
            Phone Number
            <input name="phone" placeholder="+250 789 743 080" required />
          </label>
          <label>
            Email Address
            <input name="email" type="email" placeholder="you@example.org" required />
          </label>
        </div>
      </fieldset>

      <fieldset className="signup-step">
        <legend>Step 3. Your Login Info</legend>
        <label>
          Username
          <input name="username" autoComplete="username" placeholder="admin" required />
        </label>
        <div className="form-row">
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>
          <label>
            Confirm Password
            <input
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>
        </div>
      </fieldset>

      <fieldset className="signup-step">
        <legend>Step 4. Answer this reCAPTCHA Challenge</legend>
        <label>
          Type the answer: 4 + 3 =
          <input name="captchaAnswer" inputMode="numeric" placeholder="7" required />
        </label>
      </fieldset>

      <fieldset className="signup-step">
        <legend>Step 5. Accept the Terms</legend>
        <label className="terms-option">
          <input name="termsAccepted" type="checkbox" value="yes" required />
          <span>
            I agree to RwandaVote&apos;s Terms of Service and the processing of my
            personal data according to the Privacy Policy.
          </span>
        </label>
        <p className="login-note">
          Already have an account? <a href="/login">Please login instead.</a>
        </p>
      </fieldset>

      <button className="primary-button" type="submit" disabled={loading}>
        {loading ? <Loader2 size={18} /> : <Rocket size={18} />}
        Create account
      </button>

      <a
        className="signup-whatsapp"
        href="https://wa.me/250789743080?text=Hello%20RwandaVote%2C%20I%20would%20like%20to%20create%20an%20online%20voting%20account."
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={18} />
        Need help? WhatsApp +250 789 743 080
      </a>

      {error ? <p className="form-error">{error}</p> : null}
      {success ? (
        <div className="signup-success">
          <strong>Account created: {success.accountId}</strong>
          <span>{success.nextStep}</span>
          <span>Username: {success.username}</span>
          <a href={success.workspace}>{success.workspace}</a>
          <ul>
            {success.onboarding.map((item) => (
              <li key={item}>
                <CheckCircle2 size={17} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </form>
  );
}
