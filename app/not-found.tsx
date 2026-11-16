import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center select-none z-10">
      {/* Broken Wicket Illustration with Octo-Cricketer */}
      <div className="relative w-64 h-64 mb-6 flex items-center justify-center">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-[0_15px_30px_rgba(239,68,68,0.3)]"
          fill="none"
        >
          {/* Pitch base */}
          <ellipse cx="100" cy="180" rx="80" ry="14" fill="#161b22" />
          <ellipse cx="100" cy="180" rx="76" ry="10" fill="#39d353" opacity="0.15" />

          {/* Left Stump */}
          <rect x="74" y="80" width="8" height="95" rx="3" fill="#ca8a04" stroke="#854d0e" strokeWidth="1.5" />

          {/* Middle Stump (Broken / Tilted) */}
          <g transform="rotate(28 98 120)">
            <rect x="94" y="70" width="8" height="55" rx="3" fill="#ca8a04" stroke="#854d0e" strokeWidth="1.5" />
          </g>
          <rect x="94" y="130" width="8" height="45" rx="3" fill="#ca8a04" stroke="#854d0e" strokeWidth="1.5" />

          {/* Right Stump (Flying back) */}
          <g transform="rotate(-15 118 100)">
            <rect x="114" y="82" width="8" height="93" rx="3" fill="#ca8a04" stroke="#854d0e" strokeWidth="1.5" />
          </g>

          {/* Bails flying in the air */}
          <rect x="65" y="45" width="28" height="5" rx="2" fill="#eab308" transform="rotate(-35 75 45)" />
          <rect x="125" y="40" width="28" height="5" rx="2" fill="#eab308" transform="rotate(45 135 40)" />

          {/* Red Cricket Ball crashing through */}
          <circle cx="102" cy="115" r="14" fill="#ef4444" />
          <circle cx="102" cy="115" r="12" fill="#b91c1c" />
          <path d="M92 118 C98 108 106 108 112 118" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 1" />

          {/* Impact starbursts */}
          <path d="M100 95 L100 85 M120 105 L130 100 M80 105 L70 100" stroke="#facc15" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* 404 Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ef4444]/15 border border-[#ef4444]/35 text-[#ef4444] font-mono-code text-xs font-bold mb-4">
        <span>BOWLED OUT! · 404</span>
      </div>

      {/* Main Heading */}
      <h1 className="font-display text-5xl sm:text-6xl tracking-wider text-white uppercase mb-3">
        MIDDLE STUMP UPROOTED<span className="text-[#ef4444]">!</span>
      </h1>

      <p className="font-mono-code text-sm text-[#9198a1] max-w-md leading-relaxed mb-8">
        We couldn&apos;t find this player on the GitHub pitch. The profile might be private, misspelled, or has no public contributions yet.
      </p>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#39d353] to-[#26a641] hover:from-[#4ae168] hover:to-[#2ec04e] text-black font-display text-lg tracking-wider transition-all shadow-[0_0_20px_rgba(57,211,83,0.35)] cursor-pointer"
        >
          <svg className="w-4 h-4 stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span>TRY ANOTHER USERNAME</span>
        </Link>
      </div>
    </div>
  );
}
