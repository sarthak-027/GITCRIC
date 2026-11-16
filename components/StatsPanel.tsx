'use client';

import React from 'react';
import { ProfileCardData } from '@/lib/types';
import { Star } from '@/components/Icons';

interface StatsPanelProps {
  cardData: ProfileCardData;
  className?: string;
}

export function StatsPanel({ cardData, className = '' }: StatsPanelProps) {
  const { attributes, playstyles, tierConfig } = cardData;

  const renderStars = (count: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-3.5 h-3.5 ${
              star <= count
                ? 'text-[#e3b341] fill-[#e3b341]'
                : 'text-white/15'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className={`flex flex-col gap-5 w-full ${className}`}>
      {/* ATTRIBUTES PANEL */}
      <div className="glass-panel rounded-2xl p-5 border border-white/10 shadow-lg">
        <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-white/10">
          <h3 className="font-display text-xl tracking-wider uppercase text-[#e6edf3]">
            Attributes
          </h3>
          <span className="font-mono-code text-[11px] text-[#39d353] font-semibold bg-[#39d353]/10 px-2 py-0.5 rounded-full border border-[#39d353]/25">
            CALCULATED
          </span>
        </div>

        <div className="flex flex-col gap-3.5 text-sm">
          {/* Skill moves */}
          <div className="flex items-center justify-between">
            <span className="text-[#9198a1] font-medium">Skill Moves</span>
            {renderStars(attributes.skillMoves)}
          </div>

          {/* Weak foot */}
          <div className="flex items-center justify-between">
            <span className="text-[#9198a1] font-medium">Weak Foot</span>
            {renderStars(attributes.weakFoot)}
          </div>

          {/* Work rate */}
          <div className="flex items-center justify-between">
            <span className="text-[#9198a1] font-medium">Work Rate</span>
            <div className="font-mono-code text-xs font-bold text-[#e6edf3]">
              <span className="text-[#39d353]">{attributes.workRate.attack}</span>
              <span className="text-[#656d76] mx-1">/</span>
              <span className="text-[#58a6ff]">{attributes.workRate.defense}</span>
            </div>
          </div>

          {/* Style */}
          <div className="flex items-center justify-between">
            <span className="text-[#9198a1] font-medium">Style</span>
            <span className="font-mono-code text-xs font-bold text-white bg-white/10 px-2 py-0.5 rounded">
              {attributes.style}
            </span>
          </div>
        </div>
      </div>

      {/* PLAYSTYLES PANEL */}
      <div className="glass-panel rounded-2xl p-5 border border-white/10 shadow-lg">
        <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-white/10">
          <h3 className="font-display text-xl tracking-wider uppercase text-[#e6edf3]">
            Playstyles
          </h3>
          <span className="font-mono-code text-[11px] text-[#9198a1]">
            {playstyles.length} TRAITS
          </span>
        </div>

        {playstyles.length === 0 ? (
          <p className="text-xs text-[#9198a1] font-mono-code py-2">
            Standard profile traits active.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {playstyles.map((style, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-2.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/15 transition-all"
              >
                <div
                  className="flex items-center justify-center w-8 h-8 rounded-lg text-lg shrink-0 shadow-inner"
                  style={{
                    backgroundColor:
                      style.rarity === 'gold'
                        ? 'rgba(212, 175, 55, 0.2)'
                        : 'rgba(255, 255, 255, 0.08)',
                    border: `1px solid ${
                      style.rarity === 'gold'
                        ? 'rgba(212, 175, 55, 0.4)'
                        : 'rgba(255, 255, 255, 0.12)'
                    }`,
                  }}
                >
                  {style.icon}
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-[#e6edf3] tracking-wide">
                      {style.name}
                    </span>
                    {style.rarity === 'gold' && (
                      <span className="text-[10px] uppercase font-mono-code px-1.5 py-0.2 rounded bg-[#d4af37]/20 text-[#f5d076] font-bold">
                        Plus
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-[#9198a1] leading-relaxed line-clamp-2 mt-0.5">
                    {style.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SCOUTING SUMMARY CARD */}
      <div className="glass-panel rounded-2xl p-4 border border-white/10 text-xs">
        <div className="flex items-center gap-2 text-[#39d353] font-mono-code font-semibold mb-1">
          <span>🏏</span>
          <span className="uppercase tracking-wider">SCOUT NOTE</span>
        </div>
        <p className="text-[#9198a1] leading-relaxed italic">
          &ldquo;{cardData.archetype.description}&rdquo;
        </p>
      </div>
    </div>
  );
}
