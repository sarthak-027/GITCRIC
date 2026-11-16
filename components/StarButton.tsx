'use client';

import React from 'react';
import { Star } from '@/components/Icons';

interface StarButtonProps {
  repoUrl?: string;
  initialStars?: number;
  className?: string;
}

export function StarButton({
  repoUrl = 'https://github.com',
  initialStars = 1420,
  className = '',
}: StarButtonProps) {
  return (
    <a
      href={repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#161b22]/90 hover:bg-[#21262d] border border-white/10 hover:border-white/20 transition-all duration-200 text-xs font-mono-code text-[#e6edf3] shadow-md group ${className}`}
    >
      <div className="flex items-center gap-1.5">
        <Star className="w-3.5 h-3.5 text-[#e3b341] fill-[#e3b341] transition-transform group-hover:scale-110" />
        <span className="font-semibold">Star on GitHub</span>
      </div>
      <span className="inline-block w-px h-3 bg-white/20" />
      <span className="text-[#9198a1] font-mono group-hover:text-white transition-colors">
        {initialStars.toLocaleString()}
      </span>
    </a>
  );
}
