'use client';

import React, { useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { ProfileCardData, Tier } from '@/lib/types';

export type CardShape = 'shield' | 'slab' | 'crest';

interface CricketCardProps {
  cardData: ProfileCardData;
  enableTilt?: boolean;
  className?: string;
  cardId?: string;
  shape?: CardShape;
}

export function CricketCard({
  cardData,
  enableTilt = false,
  className = '',
  cardId = 'cricket-card',
  shape = 'shield',
}: CricketCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const {
    user,
    stats,
    tier,
    position,
    topLanguage,
    countryCode,
    archetype,
  } = cardData;

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const px = Math.min(Math.max((x / rect.width) * 100, 0), 100);
      const py = Math.min(Math.max((y / rect.height) * 100, 0), 100);

      setGlarePos({ x: px, y: py, opacity: 0.85 });

      if (enableTilt) {
        const rotateX = -((y - centerY) / centerY) * 13;
        const rotateY = ((x - centerX) / centerX) * 13;

        setTiltStyle({
          transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025)`,
          transition: 'transform 0.08s ease-out',
        });
      }
    },
    [enableTilt]
  );

  const handleMouseEnter = () => {
    setIsHovered(true);
    setGlarePos((prev) => ({ ...prev, opacity: 0.7 }));
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
    if (enableTilt) {
      setTiltStyle({
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
      });
    }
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

  // Theme styling based on tier
  const getTierTheme = (t: Tier) => {
    switch (t) {
      case 'Legend':
        return {
          chassisBorder: 'linear-gradient(135deg, #fff7d6 0%, #ffd700 25%, #d4a331 50%, #9e7016 75%, #ffe699 100%)',
          innerBorder: 'rgba(255, 230, 153, 0.45)',
          innerBg: 'linear-gradient(180deg, #18140a 0%, #100d06 40%, #080602 100%)',
          plateBg: 'linear-gradient(180deg, rgba(35, 28, 12, 0.85) 0%, rgba(18, 14, 5, 0.95) 100%)',
          cardGlow: 'rgba(255, 215, 0, 0.45)',
          textGold: '#ffd700',
          textMuted: '#deb853',
          badgeBg: 'rgba(255, 215, 0, 0.15)',
          badgeBorder: 'rgba(255, 215, 0, 0.5)',
          badgeText: '#fff1a8',
          crown: '👑',
        };
      case 'Gold':
        return {
          chassisBorder: 'linear-gradient(135deg, #fff4cc 0%, #f5d076 30%, #c9952c 60%, #8c6414 85%, #ffd77a 100%)',
          innerBorder: 'rgba(245, 208, 118, 0.4)',
          innerBg: 'linear-gradient(180deg, #181308 0%, #120e04 40%, #0a0701 100%)',
          plateBg: 'linear-gradient(180deg, rgba(38, 30, 12, 0.85) 0%, rgba(20, 15, 5, 0.95) 100%)',
          cardGlow: 'rgba(245, 208, 118, 0.4)',
          textGold: '#fce28b',
          textMuted: '#cfab4a',
          badgeBg: 'rgba(245, 208, 118, 0.15)',
          badgeBorder: 'rgba(245, 208, 118, 0.45)',
          badgeText: '#fff2b8',
          crown: '★',
        };
      case 'Silver':
        return {
          chassisBorder: 'linear-gradient(135deg, #ffffff 0%, #e2e8f0 30%, #94a3b8 60%, #64748b 85%, #ffffff 100%)',
          innerBorder: 'rgba(226, 232, 240, 0.4)',
          innerBg: 'linear-gradient(180deg, #10141a 0%, #0d1015 40%, #080a0e 100%)',
          plateBg: 'linear-gradient(180deg, rgba(30, 36, 45, 0.85) 0%, rgba(15, 18, 24, 0.95) 100%)',
          cardGlow: 'rgba(180, 200, 225, 0.4)',
          textGold: '#f1f5f9',
          textMuted: '#94a3b8',
          badgeBg: 'rgba(226, 232, 240, 0.15)',
          badgeBorder: 'rgba(226, 232, 240, 0.45)',
          badgeText: '#ffffff',
          crown: '⚔️',
        };
      case 'Bronze':
      default:
        return {
          chassisBorder: 'linear-gradient(135deg, #f5d5be 0%, #c8956c 30%, #8b6137 60%, #5e3b1c 85%, #f5ceb0 100%)',
          innerBorder: 'rgba(200, 149, 108, 0.4)',
          innerBg: 'linear-gradient(180deg, #1a110a 0%, #130c06 40%, #0a0603 100%)',
          plateBg: 'linear-gradient(180deg, rgba(42, 26, 16, 0.85) 0%, rgba(22, 13, 7, 0.95) 100%)',
          cardGlow: 'rgba(200, 149, 108, 0.35)',
          textGold: '#f0bfa0',
          textMuted: '#b8835f',
          badgeBg: 'rgba(200, 149, 108, 0.15)',
          badgeBorder: 'rgba(200, 149, 108, 0.45)',
          badgeText: '#fce7d9',
          crown: '🛡️',
        };
    }
  };

  const theme = getTierTheme(tier);

  // Position accent colors
  const getPositionAccent = () => {
    switch (position) {
      case 'CAP':
        return { color: '#ffd700', bg: 'rgba(255, 215, 0, 0.2)', border: '#ffd700' };
      case 'ALL':
        return { color: '#39d353', bg: 'rgba(57, 211, 83, 0.18)', border: '#39d353' };
      case 'BAT':
        return { color: '#ff7b72', bg: 'rgba(255, 123, 114, 0.18)', border: '#ff7b72' };
      case 'BWL':
        return { color: '#79c0ff', bg: 'rgba(121, 192, 255, 0.18)', border: '#79c0ff' };
      case 'WK':
      default:
        return { color: '#d2a8ff', bg: 'rgba(210, 168, 255, 0.18)', border: '#d2a8ff' };
    }
  };

  const posAccent = getPositionAccent();

  // Shape clip styles
  const getShapeStyle = () => {
    switch (shape) {
      case 'slab':
        return {
          clipPath: undefined,
          borderRadius: '5.2cqw',
        };
      case 'crest':
        return {
          clipPath:
            'polygon(10% 0%, 90% 0%, 100% 6.5%, 100% 87%, 86% 95.5%, 50% 100%, 14% 95.5%, 0% 87%, 0% 6.5%)',
          borderRadius: undefined,
        };
      case 'shield':
      default:
        // Smooth curved trading card shield (inspired by gitfut and EA FC)
        return {
          clipPath: `url(#shield-clip-${cardId})`,
          borderRadius: undefined,
        };
    }
  };

  const shapeStyle = getShapeStyle();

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
      className={`relative w-full aspect-[540/820] select-none perspective-1000 transition-shadow duration-300 ${className}`}
    >
      {/* SVG ClipPath Definition for Smooth Curved Shield */}
      <svg width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <clipPath id={`shield-clip-${cardId}`} clipPathUnits="objectBoundingBox">
            {/* Smooth bezier curves: rounded top shoulders + elegant swooping bottom shield apex */}
            <path d="M 0.08,0 L 0.92,0 C 0.965,0 1.0,0.024 1.0,0.055 L 1.0,0.76 C 1.0,0.875 0.74,0.962 0.50,1.0 C 0.26,0.962 0.0,0.875 0.0,0.76 L 0.0,0.055 C 0.0,0.024 0.035,0 0.08,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Atmospheric Ambient Aura Glow */}
      <div
        className="absolute -inset-4 blur-2xl pointer-events-none transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle, ${theme.cardGlow} 0%, transparent 72%)`,
          opacity: isHovered ? 1 : 0.65,
        }}
      />

      {/* OUTER METALLIC CHASSIS */}
      <div
        className="relative w-full h-full p-[0.9cqw] shadow-2xl [container-type:inline-size]"
        style={{
          ...shapeStyle,
          background: theme.chassisBorder,
        }}
      >
        {/* INNER CARD BODY */}
        <div
          className="relative w-full h-full overflow-hidden flex flex-col justify-between"
          style={{
            ...shapeStyle,
            background: theme.innerBg,
            color: '#ffffff',
          }}
        >
          {/* BACKGROUND TEXTURE: Carbon weave, cricket pitch watermark & floodlights */}
          <div className="absolute inset-0 pointer-events-none opacity-25 overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 540 820" fill="none">
              <defs>
                <pattern id={`carbon-pat-${cardId}`} width="12" height="12" patternUnits="userSpaceOnUse">
                  <path d="M0 6 L6 0 L12 6 L6 12 Z" fill="rgba(255,255,255,0.08)" />
                </pattern>
                <linearGradient id={`seam-${cardId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={theme.textGold} stopOpacity="0.35" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>

              <rect width="540" height="820" fill={`url(#carbon-pat-${cardId})`} />

              {/* Radiant Stadium Floodlight Rings */}
              <circle cx="340" cy="220" r="280" stroke={`url(#seam-${cardId})`} strokeWidth="1.5" strokeDasharray="8 6" opacity="0.45" />
              <circle cx="340" cy="220" r="190" stroke={`url(#seam-${cardId})`} strokeWidth="2" opacity="0.5" />
              <line x1="340" y1="220" x2="540" y2="20" stroke={`url(#seam-${cardId})`} strokeWidth="1.5" />
              <line x1="340" y1="220" x2="120" y2="40" stroke={`url(#seam-${cardId})`} strokeWidth="1.5" />
              <line x1="340" y1="220" x2="50" y2="450" stroke={`url(#seam-${cardId})`} strokeWidth="1.5" />

              {/* Faint 99 watermark */}
              <text
                x="50%"
                y="52%"
                dominantBaseline="middle"
                textAnchor="middle"
                fill={theme.textGold}
                fontSize="240"
                fontWeight="900"
                opacity="0.05"
                fontFamily="var(--font-bebas)"
              >
                99
              </text>
            </svg>
          </div>

          {/* INNER BEVEL OUTLINE */}
          <div
            className="absolute inset-[1.4cqw] pointer-events-none"
            style={{
              ...shapeStyle,
              border: `0.3cqw solid ${theme.innerBorder}`,
            }}
          />

          {/* INTERACTIVE HOLOGRAPHIC FOIL GLARE */}
          <div
            className="absolute inset-0 pointer-events-none mix-blend-color-dodge transition-opacity duration-300"
            style={{
              opacity: glarePos.opacity,
              background: `radial-gradient(circle 320px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.45) 0%, rgba(120, 240, 200, 0.25) 25%, rgba(255, 215, 0, 0.2) 45%, transparent 70%)`,
            }}
          />

          {/* METALLIC DIAGONAL SHEEN OVERLAY */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay"
            style={{
              background:
                'linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.6) 48%, rgba(255,255,255,0.9) 50%, rgba(255,255,255,0.6) 52%, transparent 100%)',
            }}
          />

          {/* ========================================================
              CARD CONTENT
             ======================================================== */}
          <div className="relative z-10 w-full h-full p-[4cqw] flex flex-col justify-between">
            
            {/* TOP HEADER: BRAND CREST + EDITION */}
            <div className="flex items-center justify-between border-b border-white/10 pb-[1.2cqw] px-[1cqw]">
              <div className="flex items-center gap-[1.2cqw]">
                <span className="text-[3.2cqw]">🏏</span>
                <span className="font-display tracking-widest text-[3.2cqw] text-white/90">
                  GIT<span style={{ color: theme.textGold }}>CRIC</span>
                </span>
                <span className="text-[2.2cqw] px-[1.2cqw] py-[0.2cqw] rounded bg-white/10 font-mono-code font-bold tracking-wider text-white/80">
                  2026 EDITION
                </span>
              </div>

              <div className="flex items-center gap-[1cqw]">
                <span style={{ color: theme.textGold }} className="text-[3cqw]">
                  {theme.crown}
                </span>
                <span
                  className="font-display tracking-wider text-[3.4cqw] uppercase font-bold"
                  style={{ color: theme.textGold }}
                >
                  {tier}
                </span>
              </div>
            </div>

            {/* HERO SECTION: LEFT OVR PILLAR + RIGHT HERO PORTRAIT */}
            <div className="relative flex justify-between items-start mt-[1.5cqw] h-[45cqw]">
              
              {/* LEFT PILLAR: OVR + POSITION + NATION + LANGUAGE */}
              <div className="flex flex-col items-center w-[21cqw] pt-[1cqw] z-20">
                <div className="relative flex flex-col items-center">
                  <span
                    className="font-card font-black leading-[0.84] tracking-tighter"
                    style={{
                      fontSize: '21cqw',
                      color: '#ffffff',
                      textShadow: `0 4px 14px ${theme.cardGlow}, 0 1px 2px rgba(0,0,0,0.9)`,
                    }}
                  >
                    {stats.ovr}
                  </span>

                  {/* Position Pill */}
                  <div
                    className="mt-[0.6cqw] px-[2.4cqw] py-[0.5cqw] rounded-[1.2cqw] font-card font-black tracking-wider uppercase text-center shadow-lg"
                    style={{
                      fontSize: '6.4cqw',
                      lineHeight: 1,
                      color: posAccent.color,
                      backgroundColor: posAccent.bg,
                      border: `0.35cqw solid ${posAccent.border}`,
                      boxShadow: `0 0 10px ${posAccent.border}44`,
                    }}
                  >
                    {position}
                  </div>
                </div>

                {/* Vertical Divider Bead */}
                <div
                  className="w-[11cqw] h-[0.35cqw] my-[2cqw] rounded-full"
                  style={{
                    background: `linear-gradient(90deg, transparent 0%, ${theme.textGold} 50%, transparent 100%)`,
                  }}
                />

                {/* Country Flag Badge (Coin Frame) */}
                <div
                  className="flex items-center justify-center w-[10.5cqw] h-[7.5cqw] rounded-[1.4cqw] bg-black/40 border border-white/20 shadow-md backdrop-blur-xs overflow-hidden"
                  style={{ fontSize: '5.8cqw' }}
                  title={`Country: ${countryCode}`}
                >
                  {getFlagEmoji(countryCode)}
                </div>

                {/* Top Language Crest */}
                <div
                  className="mt-[1.6cqw] px-[2cqw] py-[0.6cqw] rounded-[1.2cqw] font-mono-code font-bold uppercase tracking-wider text-center max-w-[19cqw] truncate shadow-sm"
                  style={{
                    fontSize: '3.2cqw',
                    backgroundColor: theme.badgeBg,
                    border: `0.25cqw solid ${theme.badgeBorder}`,
                    color: theme.badgeText,
                  }}
                >
                  {topLanguage.length > 5 ? topLanguage.slice(0, 4) : topLanguage}
                </div>
              </div>

              {/* RIGHT HERO PORTRAIT: Cutout Avatar with Stadium Flare */}
              <div className="relative w-[36cqw] h-[46cqw] mr-[0.5cqw] flex items-center justify-center">
                {/* Radiant Floodlight Aura */}
                <div
                  className="absolute inset-0 rounded-full blur-2xl pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${theme.cardGlow} 0%, transparent 70%)`,
                  }}
                />

                {/* Avatar with dynamic edge feathering */}
                <div
                  className="relative w-full h-full overflow-hidden"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 72% 88% at 50% 44%, black 65%, transparent 98%)',
                    maskImage:
                      'radial-gradient(ellipse 72% 88% at 50% 44%, black 65%, transparent 98%)',
                  }}
                >
                  <Image
                    src={user.avatar_url}
                    alt={`${user.login} avatar`}
                    fill
                    sizes="(max-width: 768px) 300px, 450px"
                    priority
                    className="object-cover object-center filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.7)]"
                  />
                </div>

                {/* Golden Cricket Ball Emblem at Avatar Base */}
                <div
                  className="absolute bottom-1 right-2 flex items-center justify-center w-[7.8cqw] h-[7.8cqw] rounded-full border shadow-lg backdrop-blur-md"
                  style={{
                    backgroundColor: 'rgba(10, 8, 4, 0.75)',
                    borderColor: theme.textGold,
                    boxShadow: `0 0 12px ${theme.cardGlow}`,
                  }}
                >
                  <span style={{ fontSize: '4.2cqw' }}>🏏</span>
                </div>
              </div>
            </div>

            {/* NAMEPLATE BANNER: Beveled Metallic Ribbon */}
            <div className="relative my-[1.2cqw] w-full">
              <div
                className="relative w-full py-[1.2cqw] px-[2cqw] flex flex-col items-center justify-center rounded-[1.6cqw] border shadow-xl overflow-hidden"
                style={{
                  background: theme.plateBg,
                  borderColor: theme.innerBorder,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.6)',
                }}
              >
                <div
                  className="absolute top-0 inset-x-0 h-[0.3cqw] opacity-75"
                  style={{
                    background: `linear-gradient(90deg, transparent 0%, ${theme.textGold} 50%, transparent 100%)`,
                  }}
                />

                {/* Player Name */}
                <h2
                  className="font-display font-black tracking-widest uppercase text-center w-full truncate leading-none"
                  style={{
                    fontSize: user.login.length > 13 ? '8.8cqw' : '10.8cqw',
                    color: '#ffffff',
                    textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                    letterSpacing: '0.06em',
                  }}
                  title={user.name || user.login}
                >
                  {(user.name || user.login).toUpperCase()}
                </h2>

                {/* Archetype Title with Stars */}
                <div className="flex items-center gap-[1.2cqw] mt-[0.5cqw]">
                  <span style={{ color: theme.textGold }} className="text-[2.6cqw]">
                    ◆
                  </span>
                  <span
                    className="font-mono-code font-bold uppercase tracking-wider text-[2.7cqw]"
                    style={{ color: theme.textGold }}
                  >
                    {archetype.name}
                  </span>
                  <span style={{ color: theme.textGold }} className="text-[2.6cqw]">
                    ◆
                  </span>
                </div>
              </div>
            </div>

            {/* 6 CRICKET STATS SCORECARD PLATE (2 Columns x 3 Rows) */}
            <div
              className="relative w-full rounded-[2cqw] p-[2.2cqw] border shadow-xl"
              style={{
                background: theme.plateBg,
                borderColor: theme.innerBorder,
              }}
            >
              {/* Center Vertical Divider */}
              <div
                className="absolute inset-y-[2cqw] left-1/2 -translate-x-1/2 w-[0.25cqw] rounded-full opacity-35"
                style={{ backgroundColor: theme.textGold }}
              />

              <div className="grid grid-cols-2 gap-x-[4.5cqw] gap-y-[1cqw]">
                {/* Stat 1: BAT */}
                <div className="flex items-baseline justify-between pr-[1.5cqw]">
                  <span
                    className="font-card font-black leading-none"
                    style={{
                      fontSize: '7.8cqw',
                      color: stats.bat >= 90 ? theme.textGold : '#ffffff',
                      textShadow: stats.bat >= 90 ? `0 0 10px ${theme.cardGlow}` : 'none',
                    }}
                  >
                    {stats.bat}
                  </span>
                  <span className="font-display tracking-widest text-[5.4cqw] text-white/70 font-bold">
                    BAT
                  </span>
                </div>

                {/* Stat 2: BWL */}
                <div className="flex items-baseline justify-between pl-[1.5cqw]">
                  <span
                    className="font-card font-black leading-none"
                    style={{
                      fontSize: '7.8cqw',
                      color: stats.bwl >= 90 ? theme.textGold : '#ffffff',
                      textShadow: stats.bwl >= 90 ? `0 0 10px ${theme.cardGlow}` : 'none',
                    }}
                  >
                    {stats.bwl}
                  </span>
                  <span className="font-display tracking-widest text-[5.4cqw] text-white/70 font-bold">
                    BWL
                  </span>
                </div>

                {/* Stat 3: FLD */}
                <div className="flex items-baseline justify-between pr-[1.5cqw]">
                  <span
                    className="font-card font-black leading-none"
                    style={{
                      fontSize: '7.8cqw',
                      color: stats.fld >= 90 ? theme.textGold : '#ffffff',
                      textShadow: stats.fld >= 90 ? `0 0 10px ${theme.cardGlow}` : 'none',
                    }}
                  >
                    {stats.fld}
                  </span>
                  <span className="font-display tracking-widest text-[5.4cqw] text-white/70 font-bold">
                    FLD
                  </span>
                </div>

                {/* Stat 4: FIT */}
                <div className="flex items-baseline justify-between pl-[1.5cqw]">
                  <span
                    className="font-card font-black leading-none"
                    style={{
                      fontSize: '7.8cqw',
                      color: stats.fit >= 90 ? theme.textGold : '#ffffff',
                      textShadow: stats.fit >= 90 ? `0 0 10px ${theme.cardGlow}` : 'none',
                    }}
                  >
                    {stats.fit}
                  </span>
                  <span className="font-display tracking-widest text-[5.4cqw] text-white/70 font-bold">
                    FIT
                  </span>
                </div>

                {/* Stat 5: SPD */}
                <div className="flex items-baseline justify-between pr-[1.5cqw]">
                  <span
                    className="font-card font-black leading-none"
                    style={{
                      fontSize: '7.8cqw',
                      color: stats.spd >= 90 ? theme.textGold : '#ffffff',
                      textShadow: stats.spd >= 90 ? `0 0 10px ${theme.cardGlow}` : 'none',
                    }}
                  >
                    {stats.spd}
                  </span>
                  <span className="font-display tracking-widest text-[5.4cqw] text-white/70 font-bold">
                    SPD
                  </span>
                </div>

                {/* Stat 6: EXP */}
                <div className="flex items-baseline justify-between pl-[1.5cqw]">
                  <span
                    className="font-card font-black leading-none"
                    style={{
                      fontSize: '7.8cqw',
                      color: stats.exp >= 90 ? theme.textGold : '#ffffff',
                      textShadow: stats.exp >= 90 ? `0 0 10px ${theme.cardGlow}` : 'none',
                    }}
                  >
                    {stats.exp}
                  </span>
                  <span className="font-display tracking-widest text-[5.4cqw] text-white/70 font-bold">
                    EXP
                  </span>
                </div>
              </div>
            </div>

            {/* BOTTOM AUTHENTICITY EMBLEM & FOOTER */}
            <div className="flex items-center justify-between pt-[1.4cqw] px-[2cqw] border-t border-white/10 text-white/60 font-mono-code font-bold uppercase text-[2.7cqw] tracking-wider">
              <div className="flex items-center gap-[1cqw]">
                <span style={{ color: theme.textGold }}>★</span>
                <span>GITCRIC.COM</span>
              </div>

              {/* Center Hologram Authenticity Notch */}
              <div
                className="flex items-center justify-center px-[2cqw] py-[0.4cqw] rounded-full text-[2.2cqw] tracking-widest"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: `0.2cqw solid ${theme.innerBorder}`,
                  color: theme.textGold,
                }}
              >
                VERIFIED
              </div>

              <div className="truncate max-w-[18cqw]">
                @{user.login}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
