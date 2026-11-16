'use client';

import React, { useState } from 'react';
import { ProfileCardData } from '@/lib/types';
import { CricketCard, CardShape } from './CricketCard';
import { Shield, Smartphone, Hexagon } from 'lucide-react';

interface PlayerCardDisplayProps {
  cardData: ProfileCardData;
}

export function PlayerCardDisplay({ cardData }: PlayerCardDisplayProps) {
  const [shape, setShape] = useState<CardShape>('shield');

  return (
    <div className="flex flex-col items-center justify-center w-full">
      {/* SHAPE SELECTOR PILL TABS */}
      <div className="flex items-center gap-1.5 p-1 rounded-full bg-[#161b22]/90 border border-white/10 mb-5 shadow-lg backdrop-blur-md">
        <button
          onClick={() => setShape('shield')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-code transition-all cursor-pointer ${
            shape === 'shield'
              ? 'bg-[#39d353] text-black font-bold shadow-[0_0_12px_rgba(57,211,83,0.4)]'
              : 'text-[#9198a1] hover:text-white'
          }`}
          title="Classic Curved Shield (gitfut / FUT style)"
        >
          <Shield className="w-3.5 h-3.5" />
          <span>Shield</span>
        </button>

        <button
          onClick={() => setShape('slab')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-code transition-all cursor-pointer ${
            shape === 'slab'
              ? 'bg-[#39d353] text-black font-bold shadow-[0_0_12px_rgba(57,211,83,0.4)]'
              : 'text-[#9198a1] hover:text-white'
          }`}
          title="Modern Curved Stadium Slab"
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Slab</span>
        </button>

        <button
          onClick={() => setShape('crest')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-code transition-all cursor-pointer ${
            shape === 'crest'
              ? 'bg-[#39d353] text-black font-bold shadow-[0_0_12px_rgba(57,211,83,0.4)]'
              : 'text-[#9198a1] hover:text-white'
          }`}
          title="Geometric Hex Crest"
        >
          <Hexagon className="w-3.5 h-3.5" />
          <span>Hex Crest</span>
        </button>
      </div>

      {/* THE 3D PERSPECTIVE CARD */}
      <div className="w-full max-w-[340px] sm:max-w-[380px] relative">
        <CricketCard
          cardData={cardData}
          enableTilt={true}
          cardId="cricket-card"
          shape={shape}
          className="drop-shadow-[0_25px_60px_rgba(0,0,0,0.85)]"
        />
      </div>

      <p className="mt-4 text-[11px] font-mono-code text-[#656d76] uppercase tracking-wider text-center">
        Hover or drag over the card to inspect in 3D
      </p>
    </div>
  );
}
