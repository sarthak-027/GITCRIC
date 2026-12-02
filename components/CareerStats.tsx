'use client';

import React from 'react';
import { ProfileCardData } from '@/lib/types';

interface CareerStatsProps {
  cardData: ProfileCardData;
  className?: string;
}

export function CareerStats({ cardData, className = '' }: CareerStatsProps) {
  const { scoutingMetrics, topRepos } = cardData;
  const bestRepo = topRepos && topRepos.length > 0 ? topRepos[0] : null;

  return (
    <div className={`flex flex-col gap-3 w-full ${className}`}>
      {/* CAREER SCOREBOARD — SCOUTING METRICS */}
      <div className="rounded-2xl p-4 sm:p-5 bg-[#090d1a]/90 border border-white/10 shadow-xl backdrop-blur-md">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="w-5 h-[2px] rounded-full bg-[#e5be53]" />
            <h3 className="font-mono-code text-[11px] font-bold tracking-[0.2em] uppercase text-[#b1bac4]">
              Scouting Metrics
            </h3>
          </div>
          <span className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[#f5d076] bg-[#f5d076]/10 px-2 py-0.5 rounded-full border border-[#f5d076]/25">
            Scoreboard
          </span>
        </div>

        <div className="flex flex-col gap-2.5">
          {scoutingMetrics.map((metric) => (
            <div key={metric.key} className="flex flex-col gap-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-medium text-[#e6edf3]">
                  {metric.label}
                </span>
                <div className="flex items-baseline gap-2.5 shrink-0">
                  <span className="text-[11px] font-mono-code text-[#8b949e] tabular-nums">
                    {metric.displayValue}
                  </span>
                  <span className="font-display text-base font-extrabold text-[#f5d076] w-6 text-right tabular-nums leading-none">
                    {metric.score}
                  </span>
                </div>
              </div>

              {/* Sleek Golden Progress Bar */}
              <div className="w-full h-[3.5px] rounded-full bg-white/[0.08] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${Math.max(2, metric.score)}%`,
                    background:
                      'linear-gradient(90deg, #9a7420 0%, #e5be53 65%, #fde68a 100%)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TOP REPOSITORY HIGHLIGHT */}
      {bestRepo && (
        <div className="p-3 rounded-2xl bg-[#090d1a]/80 border border-white/10 flex flex-col gap-1">
          <div className="flex items-center justify-between text-[10px] font-mono-code text-[#9198a1] uppercase">
            <span>HIGHEST INNINGS (TOP REPO)</span>
            <span className="text-[#f5d076] font-bold">
              ★ {bestRepo.stargazers_count.toLocaleString()}
            </span>
          </div>
          <a
            href={bestRepo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-code text-xs font-bold text-[#39d353] hover:underline truncate"
          >
            {bestRepo.name}
          </a>
          <p className="text-[11px] text-[#9198a1] line-clamp-1 leading-relaxed">
            {bestRepo.description || 'No repository description provided.'}
          </p>
        </div>
      )}
    </div>
  );
}
