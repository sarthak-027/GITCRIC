'use client';

import React from 'react';

interface LiveCounterProps {
  className?: string;
}

export function LiveCounter({ className = '' }: LiveCounterProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Pulsing Green Dot */}
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39d353] opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#39d353] shadow-[0_0_8px_#39d353]" />
      </span>

      <span className="text-xs sm:text-sm text-[#b1bac4] font-mono-code tracking-wide">
        Live GitHub REST Scouting · Instant 99-Rating Engine
      </span>
    </div>
  );
}
