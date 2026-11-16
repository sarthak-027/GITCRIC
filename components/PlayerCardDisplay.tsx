'use client';

import React from 'react';
import { ProfileCardData } from '@/lib/types';
import { CricketCard } from './CricketCard';

interface PlayerCardDisplayProps {
  cardData: ProfileCardData;
}

export function PlayerCardDisplay({ cardData }: PlayerCardDisplayProps) {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      {/* THE 3D PERSPECTIVE CARD MATCHING THE EXACT FUT PLAQUE PHOTO */}
      <div className="w-full max-w-[340px] sm:max-w-[390px] relative">
        <CricketCard
          cardData={cardData}
          enableTilt={true}
          cardId="cricket-card"
          className="drop-shadow-[0_25px_60px_rgba(0,0,0,0.85)]"
        />
      </div>

      <p className="mt-4 text-[11px] font-mono-code text-[#656d76] uppercase tracking-wider text-center">
        Hover or move your cursor over the card to inspect in 3D
      </p>
    </div>
  );
}
