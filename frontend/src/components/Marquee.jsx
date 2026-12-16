import React from "react";

const Marquee = ({ items, dark = true }) => (
  <div className={`overflow-hidden py-5 border-y ${dark ? "bg-walnut text-cream border-walnut" : "bg-parchment text-cocoa border-cocoa/15"}`}>
    <div className="marquee-track">
      {[0, 1].map((copy) => (
        <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
          {items.map((item, i) => (
            <span key={i} className="flex items-center shrink-0">
              <span className="font-display italic text-xl md:text-2xl px-6 whitespace-nowrap">{item}</span>
              <svg viewBox="0 0 24 24" className={`w-3.5 h-3.5 shrink-0 ${dark ? "text-amber-glow" : "text-saffron"}`} fill="currentColor">
                <path d="M12 2c1.8 2.6 4.2 4 7 4-1.6 2.4-1.6 4.6 0 7-2.8 0-5.2 1.4-7 4-1.8-2.6-4.2-4-7-4 1.6-2.4 1.6-4.6 0-7 2.8 0 5.2-1.4 7-4z" opacity="0.85" />
              </svg>
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default Marquee;
