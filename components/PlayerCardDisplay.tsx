'use client';

import React from 'react';
import { ProfileCardData } from '@/lib/types';
import { CricketCard } from './CricketCard';

interface PlayerCardDisplayProps {
  cardData: ProfileCardData;
}

export function PlayerCardDisplay({ cardData }: PlayerCardDisplayProps) {
  return (
    <div className="flex flex-col items-center justify-center w-full relative">
      <div className="w-full max-w-[290px] sm:max-w-[320px] lg:max-w-[340px] relative cursor-grab active:cursor-grabbing">
        <CricketCard
          cardData={cardData}
          enableTilt={true}
          cardId="cricket-card"
          className="animate-walkout"
        />
      </div>
      {/* Stadium Pedestal Shadow */}
      <div
        className="w-48 h-4 rounded-full blur-xl opacity-65 -mt-2 pointer-events-none"
        style={{ background: cardData.tierConfig.glowColor }}
      />
    </div>
  );
}
