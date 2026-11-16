'use client';

import React, { useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { ProfileCardData } from '@/lib/types';

interface CricketCardProps {
  cardData: ProfileCardData;
  enableTilt?: boolean;
  className?: string;
  cardId?: string;
}

export function CricketCard({
  cardData,
  enableTilt = false,
  className = '',
  cardId = 'cricket-card',
}: CricketCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [isHovered, setIsHovered] = useState(false);

  const {
    user,
    stats,
    tierConfig,
    position,
    topLanguage,
    countryCode,
  } = cardData;

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!enableTilt || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Max tilt +-14 degrees
      const rotateX = -((y - centerY) / centerY) * 12;
      const rotateY = ((x - centerX) / centerX) * 12;

      setTiltStyle({
        transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`,
        transition: 'transform 0.08s ease-out',
      });
    },
    [enableTilt]
  );

  const handleMouseEnter = () => {
    if (enableTilt) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (!enableTilt) return;
    setIsHovered(false);
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
    });
  };

  // Convert 2-letter country code to flag emoji
  const getFlagEmoji = (code: string) => {
    if (!code || code.length !== 2) return '🏏';
    const codePoints = code
      .toUpperCase()
      .split('')
      .map((char) => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  };

  // Tier specific frame backgrounds
  const getFrameBg = () => {
    switch (cardData.tier) {
      case 'Legend':
        return 'linear-gradient(145deg, #fef0bf 0%, #F3D680 20%, #d4a331 45%, #9e7016 75%, #4a3406 100%)';
      case 'Gold':
        return 'linear-gradient(145deg, #fff0bd 0%, #F5D076 25%, #c9952c 60%, #6e4d0b 100%)';
      case 'Silver':
        return 'linear-gradient(145deg, #ffffff 0%, #D6DCE6 30%, #8a929e 65%, #424953 100%)';
      case 'Bronze':
      default:
        return 'linear-gradient(145deg, #dfa87e 0%, #C8956C 30%, #8B6137 70%, #472b14 100%)';
    }
  };

  const getInnerPlateBg = () => {
    switch (cardData.tier) {
      case 'Legend':
        return 'linear-gradient(180deg, rgba(254, 246, 218, 0.94) 0%, rgba(226, 187, 85, 0.95) 45%, rgba(168, 127, 30, 0.97) 100%)';
      case 'Gold':
        return 'linear-gradient(180deg, rgba(254, 244, 209, 0.94) 0%, rgba(230, 183, 75, 0.95) 45%, rgba(158, 114, 25, 0.97) 100%)';
      case 'Silver':
        return 'linear-gradient(180deg, rgba(248, 250, 252, 0.95) 0%, rgba(203, 213, 225, 0.95) 50%, rgba(138, 146, 158, 0.97) 100%)';
      case 'Bronze':
      default:
        return 'linear-gradient(180deg, rgba(246, 224, 208, 0.95) 0%, rgba(200, 149, 108, 0.95) 50%, rgba(125, 83, 47, 0.97) 100%)';
    }
  };

  return (
    <div
      ref={cardRef}
      id={cardId}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        ...tiltStyle,
        ['--cqw' as string]: '1cqw',
      }}
      className={`relative w-full aspect-[540/820] select-none rounded-[5.2cqw] transition-shadow duration-300 ${className}`}
    >
      {/* Outer Glow */}
      <div
        className="absolute -inset-4 rounded-[6cqw] blur-xl opacity-75 pointer-events-none transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle, ${tierConfig.glowColor} 0%, transparent 70%)`,
          opacity: isHovered ? 0.95 : 0.65,
        }}
      />

      {/* Main Card Frame with container-query */}
      <div
        className="relative w-full h-full overflow-hidden rounded-[5.2cqw] border-[0.6cqw] shadow-2xl [container-type:inline-size]"
        style={{
          background: getFrameBg(),
          borderColor: cardData.tier === 'Legend' ? '#ffe699' : cardData.tier === 'Gold' ? '#ffebad' : '#ffffff',
          color: tierConfig.textColor,
        }}
      >
        {/* Card SVG texture / geometric watermark */}
        <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 540 820" fill="none">
            <line x1="270" y1="0" x2="270" y2="820" stroke="currentColor" strokeWidth="2" strokeDasharray="8 6" />
            <circle cx="270" cy="380" r="160" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
            <line x1="0" y1="200" x2="540" y2="200" stroke="currentColor" strokeWidth="1.5" />
            <line x1="0" y1="520" x2="540" y2="520" stroke="currentColor" strokeWidth="1.5" />
            {/* 99 watermark */}
            <text
              x="50%"
              y="48%"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="currentColor"
              fontSize="240"
              fontWeight="900"
              opacity="0.08"
              fontFamily="var(--font-bebas)"
            >
              99
            </text>
          </svg>
        </div>

        {/* Inner Border / Bevel frame */}
        <div
          className="absolute inset-[1.6cqw] rounded-[4.2cqw] border-[0.35cqw] pointer-events-none shadow-inner"
          style={{
            borderColor: 'rgba(255, 255, 255, 0.5)',
            background: getInnerPlateBg(),
          }}
        />

        {/* Top Shine Accent */}
        <div
          className="absolute inset-x-0 top-0 h-[40cqw] pointer-events-none opacity-40 mix-blend-overlay"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 100%)',
          }}
        />

        {/* ================= CARD CONTENT ================= */}
        <div className="relative z-10 w-full h-full p-[4cqw] flex flex-col justify-between">
          
          {/* TOP SECTION: Left Rating/Info + Right Avatar */}
          <div className="relative flex justify-between items-start h-[48cqw]">
            {/* Left Stack: OVR, Position, Flag, Language */}
            <div className="flex flex-col items-center w-[20cqw] pt-[1.5cqw]">
              {/* OVR Rating */}
              <span
                className="font-card font-extrabold leading-[0.88] tracking-tighter"
                style={{
                  fontSize: '20cqw',
                  textShadow: '0 2px 4px rgba(0,0,0,0.15)',
                }}
              >
                {stats.ovr}
              </span>

              {/* Position */}
              <span
                className="font-card font-bold tracking-tight uppercase mt-[0.5cqw]"
                style={{
                  fontSize: '8.2cqw',
                  lineHeight: 1,
                }}
              >
                {position}
              </span>

              {/* Divider */}
              <div
                className="w-[12cqw] h-[0.3cqw] my-[1.8cqw] rounded-full opacity-40"
                style={{ backgroundColor: tierConfig.textColor }}
              />

              {/* Country Flag */}
              <div
                className="flex items-center justify-center w-[9cqw] h-[6.5cqw] rounded-[1.2cqw] shadow-xs overflow-hidden bg-black/10 border border-white/20"
                style={{ fontSize: '5.2cqw' }}
                title={`Country: ${countryCode}`}
              >
                {getFlagEmoji(countryCode)}
              </div>

              {/* Divider */}
              <div
                className="w-[12cqw] h-[0.3cqw] my-[1.8cqw] rounded-full opacity-40"
                style={{ backgroundColor: tierConfig.textColor }}
              />

              {/* Language Pill */}
              <div
                className="px-[1.8cqw] py-[0.4cqw] rounded-[1.2cqw] font-mono-code font-bold uppercase tracking-wider bg-black/15 border border-white/25 truncate max-w-[18cqw] text-center"
                style={{
                  fontSize: '3.4cqw',
                  lineHeight: 1.2,
                }}
              >
                {topLanguage.length > 5 ? topLanguage.slice(0, 4) : topLanguage}
              </div>
            </div>

            {/* Right Avatar Area */}
            <div className="relative w-[34cqw] h-[44cqw] mr-[1.5cqw] mt-[1cqw] flex items-center justify-center">
              {/* Glow Behind Avatar */}
              <div
                className="absolute inset-0 rounded-full blur-xl opacity-60 pointer-events-none"
                style={{ background: tierConfig.glowColor }}
              />

              {/* Masked Avatar */}
              <div
                className="relative w-full h-full overflow-hidden"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 68% 86% at 50% 42%, black 60%, transparent 98%)',
                  maskImage:
                    'radial-gradient(ellipse 68% 86% at 50% 42%, black 60%, transparent 98%)',
                }}
              >
                <Image
                  src={user.avatar_url}
                  alt={`${user.login} avatar`}
                  fill
                  sizes="(max-width: 768px) 250px, 400px"
                  priority
                  className="object-cover object-center filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)]"
                />
              </div>

              {/* Subtle cricket helmet/bat emblem overlay on avatar edge */}
              <div
                className="absolute bottom-1 right-1 flex items-center justify-center w-[7cqw] h-[7cqw] rounded-full bg-black/35 backdrop-blur-xs border border-white/30 text-white shadow-md"
                style={{ fontSize: '3.6cqw' }}
              >
                🏏
              </div>
            </div>
          </div>

          {/* PLAYER NAME */}
          <div className="relative flex flex-col items-center mt-[1cqw]">
            <h2
              className="font-display font-extrabold tracking-wider uppercase text-center w-full truncate px-[1cqw]"
              style={{
                fontSize: user.login.length > 12 ? '9.6cqw' : '11.8cqw',
                lineHeight: 1,
                letterSpacing: '0.04em',
                textShadow: '0 2px 4px rgba(0,0,0,0.12)',
              }}
              title={user.name || user.login}
            >
              {(user.name || user.login).toUpperCase()}
            </h2>

            {/* Separator Line */}
            <div
              className="w-[44cqw] h-[0.35cqw] mt-[1.2cqw] rounded-full opacity-50"
              style={{
                background: `linear-gradient(90deg, transparent 0%, ${tierConfig.textColor} 30%, ${tierConfig.textColor} 70%, transparent 100%)`,
              }}
            />
          </div>

          {/* STATS SECTION (2 columns x 3 rows) */}
          <div className="w-full px-[3.5cqw] py-[0.8cqw] flex flex-col gap-[0.7cqw]">
            {/* Row 1: BAT & BWL */}
            <div className="grid grid-cols-2 gap-[4cqw] items-center">
              <div className="flex items-center justify-between border-r border-black/15 pr-[3cqw]">
                <span className="font-card font-extrabold text-[7.2cqw] leading-none">
                  {stats.bat}
                </span>
                <span className="font-display text-[5.8cqw] tracking-wide opacity-85 leading-none">
                  BAT
                </span>
              </div>
              <div className="flex items-center justify-between pl-[1cqw]">
                <span className="font-card font-extrabold text-[7.2cqw] leading-none">
                  {stats.bwl}
                </span>
                <span className="font-display text-[5.8cqw] tracking-wide opacity-85 leading-none">
                  BWL
                </span>
              </div>
            </div>

            {/* Row 2: FLD & FIT */}
            <div className="grid grid-cols-2 gap-[4cqw] items-center">
              <div className="flex items-center justify-between border-r border-black/15 pr-[3cqw]">
                <span className="font-card font-extrabold text-[7.2cqw] leading-none">
                  {stats.fld}
                </span>
                <span className="font-display text-[5.8cqw] tracking-wide opacity-85 leading-none">
                  FLD
                </span>
              </div>
              <div className="flex items-center justify-between pl-[1cqw]">
                <span className="font-card font-extrabold text-[7.2cqw] leading-none">
                  {stats.fit}
                </span>
                <span className="font-display text-[5.8cqw] tracking-wide opacity-85 leading-none">
                  FIT
                </span>
              </div>
            </div>

            {/* Row 3: SPD & EXP */}
            <div className="grid grid-cols-2 gap-[4cqw] items-center">
              <div className="flex items-center justify-between border-r border-black/15 pr-[3cqw]">
                <span className="font-card font-extrabold text-[7.2cqw] leading-none">
                  {stats.spd}
                </span>
                <span className="font-display text-[5.8cqw] tracking-wide opacity-85 leading-none">
                  SPD
                </span>
              </div>
              <div className="flex items-center justify-between pl-[1cqw]">
                <span className="font-card font-extrabold text-[7.2cqw] leading-none">
                  {stats.exp}
                </span>
                <span className="font-display text-[5.8cqw] tracking-wide opacity-85 leading-none">
                  EXP
                </span>
              </div>
            </div>
          </div>

          {/* FOOTER SIGNATURE */}
          <div className="flex flex-col items-center pb-[0.8cqw]">
            <div
              className="w-[44cqw] h-[0.3cqw] mb-[1.2cqw] rounded-full opacity-40"
              style={{
                background: `linear-gradient(90deg, transparent 0%, ${tierConfig.textColor} 25%, ${tierConfig.textColor} 75%, transparent 100%)`,
              }}
            />
            <div className="w-full flex items-center justify-between px-[3.5cqw] font-mono-code font-bold opacity-75 uppercase text-[2.8cqw] tracking-wider">
              <span>GITCRIC.COM</span>
              <span>@{user.login}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
