import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Building2,
  ChartNoAxesCombined,
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  Landmark,
  Leaf,
  LockKeyhole,
  MessageCircle,
  Server,
  ShieldCheck,
  Star,
  Users,
  Vote
} from "lucide-react";
import { ElectionBuilder } from "@/components/ElectionBuilder";
import { HeroMockup } from "@/components/HeroMockup";
import { LeadForm } from "@/components/LeadForm";
import { PricingEstimator } from "@/components/PricingEstimator";
import { ServiceTabs } from "@/components/ServiceTabs";
import { SiteHeader } from "@/components/SiteHeader";
import { clientTypes, industries, stats, testimonials } from "@/lib/site-data";

const workflow = [
  {
    title: "Election setup",
    copy:
      "Define dates, questions, voter groups, authentication rules, and communication templates from the election manager.",
    icon: FileCheck2
  },
  {
    title: "Voting",
    copy:
      "Eligible voters authenticate, receive the correct ballot, submit once, and get a receipt without exposing their selections.",
    icon: Vote
  },
  {
    title: "Results",
    copy:
      "When voting closes, publish tallies, turnout summaries, receipt files, and audit exports for certification.",
    icon: ChartNoAxesCombined
  }
];

const security = [
  {
    title: "One voter, one ballot",
    copy: "Eligibility and ballot submission are recorded in one transaction to prevent repeated voting.",
    icon: BadgeCheck
  },
  {
    title: "Encrypted by default",
    copy: "Transport encryption, encrypted storage, and strict administrative access keep data protected.",
    icon: LockKeyhole
  },
  {
    title: "Audit-ready activity",
    copy: "Timestamped logs, receipt codes, and certification reports support independent review.",
    icon: Activity
  },
  {
    title: "Hosted resilience",
    copy: "Redundant infrastructure, monitoring, and disaster recovery planning keep elections available.",
    icon: Server
  }
];

const industryIcons = [
  Users,
  GraduationCap,
  Users,
  Landmark,
  Landmark,
  Building2,
  Building2,
  ChartNoAxesCombined,
  Leaf,
  BadgeCheck,
  Users,
  Building2
];

export default function Home() {
  return (
    <main id="top">
      <SiteHeader />

      <section className="hero">
        <HeroMockup />
        <div className="hero-content">
          <span className="eyebrow">
            <ShieldCheck size={17} />
            Rwanda inspired election cloud
          </span>
          <h1>An online voting system you can trust</h1>
          <p>
            Secure, simple, and fully hosted election software for associations,
            schools, cooperatives, councils, and membership organizations.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="/signup">
              <Vote size={18} />
              Try for free
            </a>
            <a className="secondary-button" href="#contact">
              Contact sales
              <ArrowRight size={17} />
            </a>
            <a
              className="whatsapp-button"
              href="https://wa.me/250789743080?text=Hello%20RwandaVote%2C%20I%20would%20like%20help%20with%20online%20voting."
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
          <div className="hero-badges" aria-label="Product highlights">
            <span>Easy setup</span>
            <span>Secure and anonymous voting</span>
          </div>
        </div>
      </section>

      <section className="logo-strip" aria-label="Review highlights">
        <span>Our customers love RwandaVote</span>
        {["Capterra", "G2 Crowd", "GetApp", "Slashdot", "SourceForge"].map((item) => (
          <strong key={item}>
            <Star size={15} />
            {item}
          </strong>
        ))}
      </section>

      <section className="section intro-section">
        <div className="section-heading">
          <span className="eyebrow">
            <CheckCircle2 size={16} />
            How it works
          </span>
          <h2>How does it work?</h2>
          <p>
            Every election can be configured differently, but online voting projects
            follow a familiar path from setup to voting to certified results.
          </p>
        </div>
        <div className="workflow-grid">
          {workflow.map((item, index) => {
            const Icon = item.icon;
            return (
              <article className="workflow-card" key={item.title}>
                <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                <Icon size={28} />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section alt-band" id="online-voting">
        <div className="section-heading compact">
          <span className="eyebrow">
            <Vote size={16} />
            Flexible voting options
          </span>
          <h2>Do it yourself, get managed help, or support multiple voting channels.</h2>
        </div>
        <ServiceTabs />
      </section>

      <section className="mid-cta">
        <div>
          <h2>An online voting system you can trust</h2>
          <p>Launch a branded voter portal with the safeguards your election deserves.</p>
        </div>
        <div className="hero-actions">
          <a className="primary-button" href="/signup">
            Try for free
          </a>
          <a className="secondary-button" href="#contact">
            Contact sales
          </a>
        </div>
      </section>

      <section className="section security-section" id="security">
        <div className="section-heading">
          <span className="eyebrow">
            <ShieldCheck size={16} />
            Security and reliability
          </span>
          <h2>Security and reliability for serious elections.</h2>
          <p>
            The platform language is inspired by public security themes: authenticated
            voters, tamper-resistant ballots, encryption, logging, monitoring, and
            resilient hosting.
          </p>
        </div>
        <div className="security-grid">
          {security.map((item) => {
            const Icon = item.icon;
            return (
              <article className="security-card" key={item.title}>
                <Icon size={24} />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section pricing-section" id="pricing">
        <div className="section-heading">
          <span className="eyebrow">
            <ChartNoAxesCombined size={16} />
            Pricing calculator
          </span>
          <h2>Estimate an election scope from live backend logic.</h2>
          <p>
            Public pricing is generally based on eligible voters, with small trial
            elections offered free and managed services quoted separately. The calculator
            here uses a demo formula for local development.
          </p>
        </div>
        <PricingEstimator />
      </section>

      <section className="section industries-section">
        <div className="section-heading compact">
          <span className="eyebrow">
            <Users size={16} />
            Industries served
          </span>
          <h2>Built for organizations that need defensible decisions.</h2>
        </div>
        <div className="industry-grid">
          {industries.map((industry, index) => {
            const Icon = industryIcons[index];
            return (
              <a href="#contact" className="industry-tile" key={industry}>
                <Icon size={21} />
                {industry}
              </a>
            );
          })}
        </div>
      </section>

      <section className="section proof-section">
        <div className="proof-copy">
          <span className="eyebrow">
            <Star size={16} />
            Customer proof
          </span>
          <h2>Support, clarity, and reporting are the product.</h2>
          <p>
            Election tools have to serve voters, administrators, scrutineers, and
            boards at the same time. The page pairs operational metrics with short
            testimonials to make that trust visible.
          </p>
          <div className="stats-grid">
            {stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.name}>
              <div className="stars" aria-label="Five star review">
                <Star size={16} />
                <Star size={16} />
                <Star size={16} />
                <Star size={16} />
                <Star size={16} />
              </div>
              <p>"{testimonial.quote}"</p>
              <strong>{testimonial.name}</strong>
              <span>{testimonial.role}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="client-band" aria-label="Client types">
        <span>Trusted election patterns for</span>
        {clientTypes.map((type) => (
          <strong key={type}>{type}</strong>
        ))}
      </section>

      <section className="section demo-section">
        <ElectionBuilder />
      </section>

      <section className="contact-section">
        <div className="contact-copy">
          <span className="eyebrow">
            <ShieldCheck size={16} />
            Elevate your elections
          </span>
          <h2>Launch with the right mix of software, service, and support.</h2>
          <p>
            Use the form to submit a local lead through the API route and receive a
            scoped estimate response from the server.
          </p>
          <a
            className="contact-whatsapp"
            href="https://wa.me/250789743080?text=Hello%20RwandaVote%2C%20I%20would%20like%20help%20with%20online%20voting."
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={20} />
            <span>
              WhatsApp
              <strong>+250 789 743 080</strong>
            </span>
          </a>
        </div>
        <LeadForm />
      </section>

      <footer className="site-footer">
        <div className="footer-about">
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark">
              <span className="sun-dot" />
            </span>
            <span>
              RwandaVote
              <small>Unofficial demo rebuild</small>
            </span>
          </a>
          <p>
            Original Next.js implementation modeled from public online-voting marketing
            patterns. Not affiliated with Simply Voting Inc.
          </p>
        </div>
        <div className="footer-column">
          <strong>Solutions</strong>
          <a href="#online-voting">Managed elections</a>
          <a href="#online-voting">Online voting</a>
          <a href="#online-voting">Telephone voting</a>
          <a href="#online-voting">Paper ballots</a>
        </div>
        <div className="footer-column">
          <strong>Who we serve</strong>
          <a href="#contact">Associations</a>
          <a href="#contact">Education</a>
          <a href="#contact">Cooperatives</a>
          <a href="#contact">Local councils</a>
        </div>
        <div className="footer-column">
          <strong>Resources</strong>
          <a href="#pricing">Pricing</a>
          <a href="#security">Security</a>
          <a href="#demo">Demo election</a>
          <a href="#contact">Contact us</a>
          <a
            href="https://wa.me/250789743080?text=Hello%20RwandaVote%2C%20I%20would%20like%20help%20with%20online%20voting."
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </footer>
    </main>
  );
}
