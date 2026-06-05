"use client";

import { useState } from "react";
import { CheckCircle2, FileText, Globe2, Headphones, PhoneCall } from "lucide-react";
import { solutions } from "@/lib/site-data";

const icons = [Headphones, Globe2, PhoneCall, FileText];
const serviceImages = [
  "https://images.pexels.com/photos/7971360/pexels-photo-7971360.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/7103192/pexels-photo-7103192.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/7103201/pexels-photo-7103201.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/5926267/pexels-photo-5926267.jpeg?auto=compress&cs=tinysrgb&w=900"
];

export function ServiceTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = solutions[activeIndex];
  const ActiveIcon = icons[activeIndex];

  return (
    <div className="service-tabs">
      <div className="tab-list" role="tablist" aria-label="Voting service options">
        {solutions.map((solution, index) => {
          const Icon = icons[index];
          return (
            <button
              key={solution.title}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              className={activeIndex === index ? "active" : ""}
              onClick={() => setActiveIndex(index)}
            >
              <Icon size={18} />
              {solution.title}
            </button>
          );
        })}
      </div>

      <div className="tab-panel" role="tabpanel">
        <div>
          <span className="eyebrow">{active.eyebrow}</span>
          <h3>{active.title}</h3>
          <p>{active.copy}</p>
          <ul>
            {active.bullets.map((bullet) => (
              <li key={bullet}>
                <CheckCircle2 size={18} />
                {bullet}
              </li>
            ))}
          </ul>
        </div>
        <div className="service-visual">
          <img src={serviceImages[activeIndex]} alt="" />
          <div className="service-caption">
            <ActiveIcon size={34} />
            <div>
              <strong>{active.title}</strong>
              <span>Configured as one election project</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
