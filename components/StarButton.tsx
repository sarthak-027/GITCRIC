'use client';

import React, { useEffect, useState } from 'react';
import { Star } from '@/components/Icons';

const DEFAULT_REPO_URL = 'https://github.com/sarthak-027/GITCRIC';
const DEFAULT_API_URL = 'https://api.github.com/repos/sarthak-027/GITCRIC';

interface StarButtonProps {
  repoUrl?: string;
  className?: string;
}

export function StarButton({
  repoUrl = DEFAULT_REPO_URL,
  className = '',
}: StarButtonProps) {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchLiveStars() {
      try {
        const match = repoUrl.match(/github\.com\/([^/]+\/[^/?#]+)/i);
        const apiUrl = match
          ? `https://api.github.com/repos/${match[1].replace(/\.git$/, '')}`
          : DEFAULT_API_URL;

        const res = await fetch(apiUrl, {
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && typeof data.stargazers_count === 'number') {
          setStars(data.stargazers_count);
        }
      } catch {
        // Leave stars null on network error; never render a fake count
      }
    }

    fetchLiveStars();
    return () => {
      cancelled = true;
    };
  }, [repoUrl]);

  return (
    <a
      href={repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161b22]/90 hover:bg-[#21262d] border border-white/10 hover:border-[#e3b341]/40 transition-all duration-200 text-xs font-mono-code text-[#e6edf3] shadow-md group ${className}`}
    >
      <div className="flex items-center gap-1.5">
        <Star className="w-3.5 h-3.5 text-[#e3b341] fill-[#e3b341] transition-transform group-hover:scale-110" />
        <span className="font-semibold">Star on GitHub</span>
      </div>
      {stars !== null && (
        <>
          <span className="inline-block w-px h-3 bg-white/20" />
          <span className="text-[#fde047] font-bold tabular-nums">
            {stars.toLocaleString()}
          </span>
        </>
      )}
    </a>
  );
}
