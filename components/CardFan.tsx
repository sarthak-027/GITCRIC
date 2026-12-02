'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MOCK_PROFILES } from '@/lib/mock-data';
import { CricketCard } from './CricketCard';

export function CardFan() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  // 5-Card Vertical 3D Showcase (zero tilt on background cards, stepped depth & height)
  const cards = [
    { key: 'pewdiepie-archdaemon', xOffset: -148, yOffset: -26, scale: 0.78, zIndex: 10 },
    { key: 'ThePrimeagen', xOffset: -76, yOffset: -10, scale: 0.89, zIndex: 25 },
    { key: 'torvalds', xOffset: 0, yOffset: 8, scale: 1.0, zIndex: 45 },
    { key: 't3dotgg', xOffset: 76, yOffset: -10, scale: 0.89, zIndex: 25 },
    { key: 'gaearon', xOffset: 148, yOffset: -26, scale: 0.78, zIndex: 10 },
  ];

  const spotlightIndex = activeCard !== null ? activeCard : 2;
  const spotlightKey = cards[spotlightIndex]?.key || 'torvalds';
  const spotlightProfile = MOCK_PROFILES[spotlightKey];

  return (
    <div className="relative w-full max-w-[600px] h-[460px] sm:h-[510px] flex flex-col items-center justify-center select-none perspective-1000 lg:-translate-x-10 lg:translate-y-5">
      {/* Circular border and 99 watermark behind cards */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[360px] sm:w-[450px] h-[360px] sm:h-[450px] rounded-full border border-white/10 [mask-image:radial-gradient(circle,black_50%,transparent_100%)] flex items-center justify-center">
          <span className="font-display text-[150px] sm:text-[210px] font-extrabold text-white/[0.04] select-none tracking-tighter">
            99
          </span>
        </div>
      </div>

      {/* Orbit ring decorative */}
      <div className="absolute w-[420px] h-[420px] rounded-full border border-dashed border-[#39d353]/15 animate-spin-slow pointer-events-none" />

      {/* 5-Card Vertical 3D Stage */}
      <div className="relative w-[205px] sm:w-[235px] aspect-[540/820] flex items-center justify-center scale-[0.76] sm:scale-90 xl:scale-100 transition-transform">
        {cards.map((c, index) => {
          const profile = MOCK_PROFILES[c.key];
          if (!profile) return null;

          const isHovered = activeCard === index;
          const translateY = isHovered ? c.yOffset - 18 : c.yOffset;
          const translateX = isHovered ? c.xOffset * 0.94 : c.xOffset;
          const scale = isHovered ? 1.06 : c.scale;
          const currentZ = isHovered ? 60 : c.zIndex;

          return (
            <div
              key={c.key}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
              className="absolute inset-0 transition-all duration-300 ease-out cursor-pointer"
              style={{
                transform: `translateX(${translateX}px) translateY(${translateY}px) scale(${scale})`,
                zIndex: currentZ,
                background: 'transparent',
              }}
            >
              <Link href={`/${profile.user.login}`} className="block w-full h-full bg-transparent">
                <CricketCard
                  cardData={profile}
                  enableTilt={isHovered}
                />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Interactive Selector & Live Spotlight Readout Below Cards */}
      {spotlightProfile && (
        <div className="mt-6 z-30 flex flex-col items-center gap-2">
          <Link
            href={`/${spotlightProfile.user.login}`}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0d1117]/85 border border-white/10 hover:border-[#39d353]/50 backdrop-blur-md text-xs font-mono-code transition-all group"
          >
            <span className="w-2 h-2 rounded-full bg-[#39d353] animate-pulse" />
            <span className="text-white font-semibold">@{spotlightProfile.user.login}</span>
            <span className="text-white/30">·</span>
            <span className="text-[#fde047] font-bold">{spotlightProfile.stats.ovr} OVR</span>
            <span className="text-[#9198a1]">[{spotlightProfile.position}]</span>
            <span className="text-[#39d353] group-hover:translate-x-0.5 transition-transform">
              Scout →
            </span>
          </Link>

          <div className="flex items-center gap-1.5">
            {cards.map((c, idx) => (
              <button
                key={c.key}
                type="button"
                aria-label={`Highlight ${c.key}`}
                onMouseEnter={() => setActiveCard(idx)}
                onFocus={() => setActiveCard(idx)}
                onClick={() => setActiveCard(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  spotlightIndex === idx
                    ? 'w-5 bg-[#39d353]'
                    : 'w-1.5 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
