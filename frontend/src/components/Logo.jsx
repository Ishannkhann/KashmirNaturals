import React from "react";

export const LogoMark = ({ className = "w-9 h-9" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="30" fill="#1E1108" />
    <g fill="none" strokeLinecap="round">
      <path d="M32 46c-8-3.5-12-10-10.5-18C22.8 22 27.5 17.5 32 11c4.5 6.5 9.2 11 10.5 17 1.5 8-2.5 14.5-10.5 18z" fill="#D97A1F" stroke="none" />
      <path d="M32 18v18" stroke="#8E2F14" strokeWidth="2.4" />
      <path d="M32 22c-4-1.5-7-4.5-8-9" stroke="#8E2F14" strokeWidth="2.4" />
      <path d="M32 22c4-1.5 7-4.5 8-9" stroke="#8E2F14" strokeWidth="2.4" />
    </g>
    <path d="M14 48q18 10 36 0" fill="none" stroke="#E9C46A" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="32" cy="53" r="1.6" fill="#E9C46A" />
  </svg>
);

export const Logo = ({ dark = false, compact = false }) => (
  <span className="inline-flex items-center gap-3">
    <LogoMark className="w-9 h-9" />
    <span className={`leading-none ${dark ? "text-cream" : "text-ink"}`}>
      <span className="font-display font-semibold text-[1.45rem] tracking-tight block">Kashmir</span>
      {!compact && (
        <span className="text-[0.6rem] font-sans font-semibold tracking-[0.42em] uppercase opacity-70">Naturals</span>
      )}
    </span>
  </span>
);
