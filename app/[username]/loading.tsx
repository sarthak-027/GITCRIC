import React from 'react';

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center select-none">
      {/* Spinning Cricket Ball */}
      <div className="relative w-20 h-20 mb-8 animate-bounce">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full animate-spin-slow drop-shadow-[0_10px_20px_rgba(239,68,68,0.4)]"
        >
          <circle cx="50" cy="50" r="44" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="3" />
          {/* Seam */}
          <path
            d="M50 6 C74 25 74 75 50 94"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeDasharray="4 2"
            fill="none"
          />
          <path
            d="M50 6 C26 25 26 75 50 94"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeDasharray="4 2"
            fill="none"
          />
        </svg>
      </div>

      {/* Scout Status */}
      <h2 className="font-display text-4xl tracking-wider text-white uppercase mb-2">
        SCOUTING IN THE FIELD<span className="text-[#39d353]">...</span>
      </h2>
      <p className="font-mono-code text-xs text-[#9198a1] max-w-sm leading-relaxed">
        Analyzing commit velocity, centuries (100★ repos), bowling strike rates, and crease stamina from GitHub API.
      </p>

      {/* Pulsing indicator */}
      <div className="flex items-center gap-2 mt-6">
        <span className="w-2 h-2 rounded-full bg-[#39d353] animate-ping" />
        <span className="font-mono-code text-[11px] text-[#39d353] uppercase font-bold tracking-wider">
          LIVE BALL-BY-BALL TRACKING
        </span>
      </div>
    </div>
  );
}
