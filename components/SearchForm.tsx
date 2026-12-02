'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from '@/components/Icons';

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

  return (
    <div className={`w-full max-w-[500px] flex flex-col ${className}`}>
      <form onSubmit={handleSubmit} className="relative flex items-center w-full">
        {/* Monospace Input */}
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="enter github username"
          aria-label="Enter GitHub username"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck="false"
          required
          disabled={loading}
          className="w-full h-14 pl-5 pr-44 rounded-[14px] bg-[#0d1117]/85 backdrop-blur-md text-[#e6edf3] font-mono-code text-[15px] placeholder:text-[#656d76] border-[1.5px] border-white/10 transition-all duration-200 outline-none focus:border-[#39d353] focus:ring-4 focus:ring-[#39d353]/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
        />

        {/* Scout Player Button */}
        <button
          type="submit"
          disabled={loading}
          className="absolute right-2 h-10 px-4 rounded-[10px] font-display text-[18px] tracking-wider text-black bg-gradient-to-r from-[#39d353] to-[#26a641] hover:from-[#4ae168] hover:to-[#2ec04e] active:scale-95 transition-all duration-200 flex items-center gap-1.5 shadow-[0_0_15px_rgba(57,211,83,0.35)] cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <span>SCOUTING</span>
              <Loader2 className="w-4 h-4 animate-spin text-black" />
            </>
          ) : (
            <>
              <span>SCOUT PLAYER</span>
              <span aria-hidden="true"></span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
