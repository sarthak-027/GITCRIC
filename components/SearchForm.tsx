'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Loader2 } from '@/components/Icons';

interface SearchFormProps {
  initialValue?: string;
  className?: string;
}

export function SearchForm({ initialValue = '', className = '' }: SearchFormProps) {
  const [username, setUsername] = useState(initialValue);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUser = username.trim().replace(/^@/, '');
    if (!cleanUser) return;
    setLoading(true);
    router.push(`/${cleanUser}`);
  };

  const handleQuickPick = (name: string) => {
    setUsername(name);
    setLoading(true);
    router.push(`/${name}`);
  };

  return (
    <div className={`w-full max-w-[480px] flex flex-col gap-3.5 ${className}`}>
      <form onSubmit={handleSubmit} className="relative flex items-center w-full">
        {/* Monospace Input */}
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="github username"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck="false"
          required
          disabled={loading}
          className="w-full h-14 pl-5 pr-36 rounded-[14px] bg-[#0d1117]/85 backdrop-blur-md text-[#e6edf3] font-mono-code text-[15px] placeholder:text-[#656d76] border-[1.5px] border-white/10 transition-all duration-200 outline-none focus:border-[#39d353] focus:ring-4 focus:ring-[#39d353]/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
        />

        {/* Scout Button */}
        <button
          type="submit"
          disabled={loading}
          className="absolute right-2 h-10 px-5 rounded-[10px] font-display text-[19px] tracking-wider text-black bg-gradient-to-r from-[#39d353] to-[#26a641] hover:from-[#4ae168] hover:to-[#2ec04e] active:scale-95 transition-all duration-200 flex items-center gap-2 shadow-[0_0_15px_rgba(57,211,83,0.35)] cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <span>SCOUTING</span>
              <Loader2 className="w-4 h-4 animate-spin text-black" />
            </>
          ) : (
            <>
              <span>SCOUT</span>
              <ArrowRight className="w-4 h-4 text-black stroke-[2.5]" />
            </>
          )}
        </button>
      </form>

      {/* Quick-try links */}
      <div className="flex items-center flex-wrap gap-1.5 text-xs text-[#9198a1] font-mono-code pl-1">
        <span>try</span>
        <button
          type="button"
          onClick={() => handleQuickPick('torvalds')}
          className="text-[#39d353] hover:underline cursor-pointer bg-white/5 hover:bg-white/10 px-1.5 py-0.5 rounded transition-colors"
        >
          torvalds
        </button>
        <span>·</span>
        <button
          type="button"
          onClick={() => handleQuickPick('sindresorhus')}
          className="text-[#39d353] hover:underline cursor-pointer bg-white/5 hover:bg-white/10 px-1.5 py-0.5 rounded transition-colors"
        >
          sindresorhus
        </button>
        <span>·</span>
        <button
          type="button"
          onClick={() => handleQuickPick('shadcn')}
          className="text-[#39d353] hover:underline cursor-pointer bg-white/5 hover:bg-white/10 px-1.5 py-0.5 rounded transition-colors"
        >
          shadcn
        </button>
        <span>·</span>
        <span className="text-[#656d76]">or your own</span>
      </div>
    </div>
  );
}
