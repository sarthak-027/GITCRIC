'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MOCK_PROFILES } from '@/lib/mock-data';
import { CricketCard } from './CricketCard';

export function CardFan() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const cards = [
    { key: 'torvalds', rotation: -10.5, xOffset: -60, zIndex: 10 },
    { key: 'ThePrimeagen', rotation: -3.5, xOffset: -20, zIndex: 20 },
    { key: 'pewdiepie-archdaemon', rotation: 3.5, xOffset: 20, zIndex: 30 },
    { key: 't3dotgg', rotation: 10.5, xOffset: 60, zIndex: 40 },
  ];

  return (
    <div className="relative w-full max-w-[560px] h-[520px] sm:h-[580px] flex items-center justify-center select-none perspective-1000">
      {/* Circular border and 99 watermark behind cards */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[380px] sm:w-[460px] h-[380px] sm:h-[460px] rounded-full border border-white/10 [mask-image:radial-gradient(circle,black_50%,transparent_100%)] flex items-center justify-center">
          <span className="font-display text-[160px] sm:text-[220px] font-extrabold text-white/[0.04] select-none tracking-tighter">
            99
          </span>
        </div>
      </div>

      {/* Orbit ring decorative */}
      <div className="absolute w-[440px] h-[440px] rounded-full border border-dashed border-[#39d353]/15 animate-spin-slow pointer-events-none" />

      {/* Fanned Cards */}
      <div className="relative w-[230px] sm:w-[280px] aspect-[540/840] flex items-center justify-center">
        {cards.map((c, index) => {
          const profile = MOCK_PROFILES[c.key];
          if (!profile) return null;

          const isHovered = activeCard === index;
          const rotation = isHovered ? 0 : c.rotation;
          const translateY = isHovered ? -30 : 0;
          const translateX = isHovered ? c.xOffset * 0.4 : c.xOffset;
          const scale = isHovered ? 1.08 : 1;
          const currentZ = isHovered ? 50 : c.zIndex;

          return (
            <div
              key={c.key}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
              className="absolute inset-0 transition-all duration-300 ease-out cursor-pointer"
              style={{
                transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotation}deg) scale(${scale})`,
                zIndex: currentZ,
              }}
            >
              <Link href={`/${profile.user.login}`} className="block w-full h-full">
                <CricketCard
                  cardData={profile}
                  enableTilt={false}
                  className="shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
                />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
