"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

type Language = "en" | "fr" | "rw";

type LoginSuccess = {
  organization: string;
  votingWebsite: string;
  workspace: string;
  message: string;
};

const copy = {
  en: {
    title: "Election Manager",
    javascriptTitle: "JavaScript Disabled",
    javascriptBody:
      "Your browser has JavaScript disabled. To use the Election Manager you must enable JavaScript.",
    errorTitle: "Error",
    invalidAccount: "This voting website does not exist.",
    welcome: "Welcome to the Election Manager",
    instruction: "Please enter your organization's voting website.",
    loginHeading: "Login",
    votingWebsite: "Voting Website",
    loginButton: "Login",
    problem: "Problem logging in? Please consult our",
    documentation: "documentation",
    or: "or",
    contactUs: "contact us",
    forgot: "Forgot your voting website? Please",
    recover: "recover",
    account: "your account.",
    signupPrefix: "Don't have an account?",
    signup: "Please sign up instead.",
    powered: "Powered by",
    privacyPrefix: "We respect your",
    privacy: "privacy",
    language: "Change language"
  },
  fr: {
    title: "Gestionnaire d'election",
    javascriptTitle: "JavaScript desactive",
    javascriptBody:
      "JavaScript est desactive dans votre navigateur. Pour utiliser le gestionnaire d'election, vous devez activer JavaScript.",
    errorTitle: "Erreur",
    invalidAccount: "Ce site de vote n'existe pas.",
    welcome: "Bienvenue dans le gestionnaire d'election",
    instruction: "Veuillez entrer le site de vote de votre organisation.",
    loginHeading: "Connexion",
    votingWebsite: "Site de vote",
    loginButton: "Connexion",
    problem: "Probleme de connexion? Consultez notre",
    documentation: "documentation",
    or: "ou",
    contactUs: "contactez-nous",
    forgot: "Vous avez oublie votre site de vote? Veuillez",
    recover: "recuperer",
    account: "votre compte.",
    signupPrefix: "Vous n'avez pas de compte?",
    signup: "Veuillez vous inscrire.",
    powered: "Propulse par",
    privacyPrefix: "Nous respectons votre",
    privacy: "confidentialite",
    language: "Changer la langue"
  },
  rw: {
    title: "Ubuyobozi bw'amatora",
    javascriptTitle: "JavaScript irafunze",
    javascriptBody:
      "Mucukumbuzi yawe yafunze JavaScript. Kugira ngo ukoreshe ubuyobozi bw'amatora, banza uyifungure.",
    errorTitle: "Ikosa",
    invalidAccount: "Uru rubuga rw'itora ntirubaho.",
    welcome: "Murakaza neza mu buyobozi bw'amatora",
    instruction: "Andika urubuga rw'itora rw'umuryango wawe.",
    loginHeading: "Injira",
    votingWebsite: "Urubuga rw'itora",
    loginButton: "Injira",
    problem: "Ufite ikibazo cyo kwinjira? Reba",
    documentation: "inyandiko z'ubufasha",
    or: "cyangwa",
    contactUs: "tuvugishe",
    forgot: "Wibagiwe urubuga rw'itora? Ushobora",
    recover: "kurugarura",
    account: "kuri konti yawe.",
    signupPrefix: "Nta konti ufite?",
    signup: "Iyandikishe hano.",
    powered: "Ikozwe na",
    privacyPrefix: "Twubaha",
    privacy: "ubuzima bwite bwawe",
    language: "Hindura ururimi"
  }
};

export function LoginForm({
  showInvalidAccount
}: {
  showInvalidAccount?: boolean;
}) {
  const [language, setLanguage] = useState<Language>("en");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(showInvalidAccount ? copy.en.invalidAccount : "");
  const [success, setSuccess] = useState<LoginSuccess | null>(null);
  const t = copy[language];

  function changeLanguage(value: Language) {
    setLanguage(value);
    if (showInvalidAccount || error) {
      setError(copy[value].invalidAccount);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setLoading(true);
    setError("");
    setSuccess(null);

    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();

    if (!response.ok) {
      setError(data.error ? t.invalidAccount : t.invalidAccount);
    } else {
      setSuccess(data);
    }

    setLoading(false);
  }

  return (
    <>
      <section className="manager-card">
        <h1>{t.title}</h1>
        <noscript>
          <div className="login-warning">
            <strong>{t.javascriptTitle}</strong>
            <span>{t.javascriptBody}</span>
          </div>
        </noscript>

        {error ? (
          <div className="login-error">
            <strong>{t.errorTitle}</strong>
            <span>{error}</span>
          </div>
        ) : null}

        <div className="manager-intro">
          <h2>{t.welcome}</h2>
          <p>{t.instruction}</p>
        </div>

        <form className="manager-login-form" onSubmit={submit}>
          <h3>{t.loginHeading}</h3>
          <label>
            {t.votingWebsite}
            <div className="website-field manager-website-field">
              <input name="votingWebsite" required />
              <span>.rwandavote.com</span>
            </div>
          </label>
          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? <Loader2 size={18} /> : null}
            {t.loginButton}
          </button>
        </form>

        {success ? (
          <div className="login-success">
            <CheckCircle2 size={20} />
            <div>
              <strong>{success.message}</strong>
              <span>{success.organization}</span>
              <a href={success.workspace}>{success.workspace}</a>
            </div>
          </div>
        ) : null}

        <div className="manager-help">
          <p>
            {t.forgot} <a href="/signup">{t.recover}</a> {t.account}
          </p>
          <p>
            {t.problem} <a href="/#security">{t.documentation}</a> {t.or}{" "}
            <a href="/#contact">{t.contactUs}</a>.
          </p>
          <p>
            {t.signupPrefix} <a href="/signup">{t.signup}</a>
          </p>
        </div>
      </section>

      <footer className="login-footer">
        <span>
          {t.powered} <a href="/">RwandaVote</a>.
        </span>
        <span>
          {t.privacyPrefix} <a href="/#contact">{t.privacy}</a>.
        </span>
        <label>
          {t.language}
          <select
            value={language}
            onChange={(event) => changeLanguage(event.target.value as Language)}
          >
            <option value="en">English</option>
            <option value="fr">Francais</option>
            <option value="rw">Kinyarwanda</option>
          </select>
        </label>
      </footer>
    </>
  );
}
