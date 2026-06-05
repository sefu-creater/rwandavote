"use client";

import { useState } from "react";
import {
  ChevronDown,
  LogIn,
  Menu,
  MessageCircle,
  Rocket,
  X
} from "lucide-react";

const navGroups = [
  {
    label: "Solutions",
    items: ["Managed elections", "Online voting", "Telephone voting", "Paper ballots", "Nominations"]
  },
  {
    label: "Who we serve",
    items: ["Associations", "Education", "Unions", "Governments", "Cooperatives", "HOAs"]
  },
  {
    label: "Resources",
    items: ["Security", "Pricing", "Case studies", "Help center", "Code of ethics"]
  }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="topbar">
        <a
          className="whatsapp-link"
          href="https://wa.me/250789743080?text=Hello%20RwandaVote%2C%20I%20would%20like%20help%20with%20online%20voting."
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={15} />
          +250 789 743 080
        </a>
        <a href="/login">
          <LogIn size={15} />
          Log in
        </a>
      </div>

      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="brand" href="/" aria-label="RwandaVote home">
          <span className="brand-mark" aria-hidden="true">
            <span className="sun-dot" />
          </span>
          <span>
            RwandaVote
            <small>Election Cloud</small>
          </span>
        </a>

        <div className="desktop-nav">
          {navGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <button type="button">
                {group.label}
                <ChevronDown size={16} />
              </button>
              <div className="mega">
                {group.items.map((item) => (
                  <a key={item} href={`/#${item.toLowerCase().replaceAll(" ", "-")}`}>
                    {item}
                  </a>
                ))}
              </div>
            </div>
          ))}
          <a href="/#pricing">Pricing</a>
          <a href="/#contact">Contact</a>
        </div>

        <a className="nav-cta" href="/signup">
          <Rocket size={17} />
          Get started
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open ? (
        <div className="mobile-menu">
          {navGroups.map((group) => (
            <div key={group.label}>
              <strong>{group.label}</strong>
              {group.items.map((item) => (
                <a key={item} href={`/#${item.toLowerCase().replaceAll(" ", "-")}`}>
                  {item}
                </a>
              ))}
            </div>
          ))}
          <a href="/#pricing">Pricing</a>
          <a href="/#contact">Contact</a>
          <a href="/login">Log in</a>
          <a href="/signup">Sign up</a>
          <a
            href="https://wa.me/250789743080?text=Hello%20RwandaVote%2C%20I%20would%20like%20help%20with%20online%20voting."
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp: +250 789 743 080
          </a>
        </div>
      ) : null}
    </header>
  );
}
