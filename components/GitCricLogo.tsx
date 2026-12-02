'use client';

import React from 'react';
import Link from 'next/link';
import { Mascot } from './Mascot';

interface GitCricLogoProps {
  crestSize?: number;
  className?: string;
}

export function GitCricLogo({ crestSize = 44, className = '' }: GitCricLogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 group select-none ${className}`}
      aria-label="GitCric Home"
    >
      <div className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
        <div className="absolute inset-0 rounded-full bg-[#39d353]/25 blur-lg opacity-70 group-hover:opacity-100 transition-opacity" />
        <Mascot size={crestSize} animate={false} />
      </div>

      <div className="flex flex-col">
        <div className="relative inline-flex items-baseline -skew-x-10">
          <span
            className="font-logo font-black tracking-[0.06em] text-2xl sm:text-[28px] leading-none bg-gradient-to-b from-white via-[#e2e8f0] to-[#94a3b8] bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(255,255,255,0.25)]"
          >
            GIT
          </span>
          <span
            className="font-logo font-black tracking-[0.06em] text-2xl sm:text-[28px] leading-none bg-gradient-to-r from-[#39d353] via-[#38bdf8] to-[#fde047] bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(57,211,83,0.45)]"
          >
            CRIC
          </span>
          {/* Glowing esports underline slash */}
          <span className="absolute -bottom-1 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#39d353] via-[#38bdf8] to-[#fde047] opacity-85 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </Link>
  );
}
