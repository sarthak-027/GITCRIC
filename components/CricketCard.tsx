'use client';

import React, { useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { ProfileCardData, Tier } from '@/lib/types';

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
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const {
    user,
    stats,
    tier,
    position,
    countryCode,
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

      setGlarePos({ x: px, y: py, opacity: 0.65 });

      if (enableTilt) {
        const rotateX = -((y - centerY) / centerY) * 12;
        const rotateY = ((x - centerX) / centerX) * 12;

        setTiltStyle({
          transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`,
          transition: 'transform 0.08s ease-out',
        });
      }
    },
    [enableTilt]
  );

  const handleMouseEnter = () => {
    setIsHovered(true);
    setGlarePos((prev) => ({ ...prev, opacity: 0.5 }));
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

  // Tier color themes (Gold matches the exact physical photo, other tiers follow the same palette system)
  const getTierTheme = (t: Tier) => {
    switch (t) {
      case 'Legend':
        return {
          baseBg: '#e6b830',
          baseGradient: 'linear-gradient(165deg, #f7d24d 0%, #e0ab26 40%, #b88514 100%)',
          slashDark: '#946608',
          slashLight: '#ffe680',
          slashAccent: '#fff1a8',
          nameplateBg: 'linear-gradient(180deg, #ffe98a 0%, #fcd64e 100%)',
          textDark: '#120f04',
          textMuted: '#40330d',
          dividerColor: 'rgba(18, 15, 4, 0.28)',
          crestFill: '#fff7cc',
          crestBorder: '#946608',
          cardGlow: 'rgba(230, 184, 48, 0.5)',
        };
      case 'Gold':
      default:
        return {
          baseBg: '#eed256',
          baseGradient: 'linear-gradient(165deg, #f9df68 0%, #e8c442 45%, #c79e27 100%)',
          slashDark: '#ab811a',
          slashLight: '#ffec85',
          slashAccent: '#fff6b0',
          nameplateBg: 'linear-gradient(180deg, #ffea87 0%, #fad44a 100%)',
          textDark: '#1a1813',
          textMuted: '#4a4128',
          dividerColor: 'rgba(26, 24, 19, 0.25)',
          crestFill: '#fff9d6',
          crestBorder: '#a87f18',
          cardGlow: 'rgba(245, 208, 70, 0.45)',
        };
      case 'Silver':
        return {
          baseBg: '#d2d9e3',
          baseGradient: 'linear-gradient(165deg, #f1f5f9 0%, #cbd5e1 45%, #94a3b8 100%)',
          slashDark: '#64748b',
          slashLight: '#ffffff',
          slashAccent: '#f8fafc',
          nameplateBg: 'linear-gradient(180deg, #ffffff 0%, #e2e8f0 100%)',
          textDark: '#0f172a',
          textMuted: '#334155',
          dividerColor: 'rgba(15, 23, 42, 0.25)',
          crestFill: '#ffffff',
          crestBorder: '#64748b',
          cardGlow: 'rgba(203, 213, 225, 0.45)',
        };
      case 'Bronze':
        return {
          baseBg: '#c8956c',
          baseGradient: 'linear-gradient(165deg, #e3ae85 0%, #c48b5e 45%, #9e6438 100%)',
          slashDark: '#78441e',
          slashLight: '#fcd3b2',
          slashAccent: '#ffedd5',
          nameplateBg: 'linear-gradient(180deg, #fde4ce 0%, #eab48b 100%)',
          textDark: '#261205',
          textMuted: '#5c3114',
          dividerColor: 'rgba(38, 18, 5, 0.25)',
          crestFill: '#fff1e6',
          crestBorder: '#78441e',
          cardGlow: 'rgba(200, 149, 108, 0.45)',
        };
    }
  };

  const theme = getTierTheme(tier);

  // Normalized country code for FlagCDN
  const flagUrl = countryCode && countryCode.length === 2
    ? `https://flagcdn.com/w80/${countryCode.toLowerCase()}.png`
    : 'https://flagcdn.com/w80/in.png';

  const clipId = `fut-clip-${cardId}`;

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
      className={`relative w-full aspect-[540/840] select-none perspective-1000 transition-shadow duration-300 ${className}`}
    >
      {/* SVG ClipPath Definition matching the exact physical FUT shape from the photo */}
      <svg width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            {/* 
              Top: Scooped wings on corners, curving down then arching up into center dome peak.
              Sides: Vertical.
              Bottom: Smooth V-taper chevron down to shield apex tip.
            */}
            <path d="M 0, 0.12 C 0.08, 0.138 0.18, 0.142 0.28, 0.10 C 0.38, 0.05 0.44, 0.02 0.50, 0.02 C 0.56, 0.02 0.62, 0.05 0.72, 0.10 C 0.82, 0.142 0.92, 0.138 1.0, 0.12 L 1.0, 0.82 C 1.0, 0.895 0.72, 0.965 0.50, 1.0 C 0.28, 0.965 0.0, 0.895 0.0, 0.82 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Atmospheric Ambient Glow */}
      <div
        className="absolute -inset-4 blur-2xl pointer-events-none transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle, ${theme.cardGlow} 0%, transparent 72%)`,
          opacity: isHovered ? 1 : 0.6,
        }}
      />

      {/* CARD BODY WITH THE EXACT FUT SILHOUETTE */}
      <div
        className="relative w-full h-full overflow-hidden shadow-2xl [container-type:inline-size]"
        style={{
          clipPath: `url(#${clipId})`,
          background: theme.baseGradient,
        }}
      >
        {/* ========================================================
            BACKGROUND ARTWORK: DYNAMIC DIAGONAL SLASH BANDS & DOTS
           ======================================================== */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 540 840" fill="none">
            {/* Subtle Dot Matrix in upper left */}
            <defs>
              <pattern id={`dots-${cardId}`} width="18" height="18" patternUnits="userSpaceOnUse">
                <circle cx="9" cy="9" r="1.8" fill={theme.slashDark} opacity="0.35" />
              </pattern>
            </defs>
            <rect x="30" y="80" width="220" height="280" fill={`url(#dots-${cardId})`} opacity="0.5" />

            {/* Layer 1: Dark Ochre Diagonal Sweep (Shadow under layer 2) */}
            <path
              d="M-50,420 L380,80 L440,110 L-20,490 Z"
              fill={theme.slashDark}
              opacity="0.4"
            />

            {/* Layer 2: Main Diagonal Golden Ribbon Cutting Upward */}
            <path
              d="M-80,480 L400,30 L560,90 L80,560 Z"
              fill={theme.slashLight}
              opacity="0.55"
            />

            {/* Layer 3: Secondary Accent Slash Band */}
            <path
              d="M120,480 L560,110 L600,160 L180,540 Z"
              fill={theme.slashDark}
              opacity="0.28"
            />

            {/* Layer 4: Top-right curved halo flare */}
            <path
              d="M260,20 C360,60 520,100 540,240 L540,20 Z"
              fill={theme.slashAccent}
              opacity="0.3"
            />

            {/* Bottom Dark Slash accent above stats */}
            <path
              d="M130,470 L240,360 L260,375 L150,485 Z"
              fill={theme.slashDark}
              opacity="0.55"
            />
          </svg>
        </div>

        {/* SPECULAR INTERACTIVE FOIL REFLECTION */}
        <div
          className="absolute inset-0 pointer-events-none mix-blend-overlay transition-opacity duration-300"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle 360px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.45) 0%, transparent 70%)`,
          }}
        />

        {/* ========================================================
            CARD CONTENT STRUCTURE
           ======================================================== */}
        <div className="relative z-10 w-full h-full flex flex-col justify-between pt-[4cqw] pb-[3cqw]">
          
          {/* ======================================================
              UPPER SECTION: LEFT PILLAR + RIGHT PLAYER SILHOUETTE
             ====================================================== */}
          <div className="relative flex justify-between items-start px-[5cqw] h-[48cqw]">
            
            {/* LEFT PILLAR: CREST + FLAG + POSITION + OVR RATING */}
            <div className="flex flex-col items-center w-[18cqw] pt-[4cqw] z-20">
              
              {/* 1. Shield Crest Emblem with 3 Stars & Cricket Ball */}
              <div className="relative w-[14.5cqw] h-[17.5cqw] flex items-center justify-center filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.18)] mb-[1.5cqw]">
                <svg viewBox="0 0 100 120" className="w-full h-full" fill="none">
                  {/* Outer Shield Rim */}
                  <path
                    d="M10 12 C35 12 50 4 50 4 C50 4 65 12 90 12 C90 65 75 98 50 114 C25 98 10 65 10 12 Z"
                    fill={theme.crestFill}
                    stroke={theme.crestBorder}
                    strokeWidth="5"
                  />
                  {/* Inner Pinstripe */}
                  <path
                    d="M16 18 C36 18 50 11 50 11 C50 11 64 18 84 18 C84 62 70 92 50 106 C30 92 16 62 16 18 Z"
                    fill="none"
                    stroke={theme.crestBorder}
                    strokeWidth="1.5"
                    opacity="0.5"
                  />
                  {/* 3 Stars */}
                  <g fill={theme.crestBorder}>
                    <polygon points="32,28 34,33 39,33 35,36 37,41 32,38 27,41 29,36 25,33 30,33" />
                    <polygon points="50,23 52.5,29 58,29 53.5,32.5 55.5,38 50,34.5 44.5,38 46.5,32.5 42,29 47.5,29" />
                    <polygon points="68,28 70,33 75,33 71,36 73,41 68,38 63,41 65,36 61,33 66,33" />
                  </g>
                  {/* Cricket Ball & Seam */}
                  <circle cx="50" cy="68" r="22" stroke={theme.crestBorder} strokeWidth="3" fill="none" />
                  <path
                    d="M36 54 C46 64 54 72 64 82 M34 60 C44 70 52 78 62 88"
                    stroke={theme.crestBorder}
                    strokeWidth="2.5"
                    strokeDasharray="3 2"
                  />
                </svg>
              </div>

              {/* 2. Country Flag (Wide clean rectangle with subtle shadow) */}
              <div className="relative w-[13.5cqw] h-[8.5cqw] rounded-[0.6cqw] overflow-hidden shadow-md border border-black/15 bg-white mb-[1.2cqw]">
                <img
                  src={flagUrl}
                  alt={countryCode || 'Country'}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* 3. Position (ST / BAT / BWL / ALL / WK / CAP) in bold condensed font */}
              <span
                className="font-display font-extrabold uppercase tracking-tight leading-none text-center"
                style={{
                  fontSize: '9.5cqw',
                  color: theme.textDark,
                  letterSpacing: '0.02em',
                }}
              >
                {position}
              </span>

              {/* 4. OVR Rating Number */}
              <span
                className="font-display font-extrabold leading-[0.88] tracking-tighter text-center mt-[0.2cqw]"
                style={{
                  fontSize: '16cqw',
                  color: theme.textDark,
                }}
              >
                {stats.ovr}
              </span>
            </div>

            {/* RIGHT PLAYER SILHOUETTE / AVATAR */}
            <div className="relative w-[40cqw] h-[48cqw] flex items-end justify-center">
              {/* Soft Drop Shadow behind player */}
              <div
                className="absolute inset-0 rounded-full blur-xl pointer-events-none opacity-40"
                style={{ background: theme.slashDark }}
              />

              {/* Player Image / Silhouette */}
              <div
                className="relative w-full h-full overflow-hidden"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 80%, transparent 100%)',
                  maskImage:
                    'linear-gradient(to bottom, black 80%, transparent 100%)',
                }}
              >
                <Image
                  src={user.avatar_url}
                  alt={`${user.login} portrait`}
                  fill
                  sizes="(max-width: 768px) 320px, 480px"
                  priority
                  className="object-cover object-bottom filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
                />
              </div>
            </div>
          </div>

          {/* ======================================================
              MIDDLE SECTION: THE HORIZONTAL NAMEPLATE SHELF
             ====================================================== */}
          <div className="relative w-full my-[0.5cqw] z-20">
            <div
              className="w-full py-[1.4cqw] px-[4cqw] flex flex-col items-center justify-center shadow-xs"
              style={{
                background: theme.nameplateBg,
                borderTop: '0.2cqw solid rgba(255,255,255,0.6)',
                borderBottom: '0.2cqw solid rgba(0,0,0,0.08)',
              }}
            >
              {/* Bold Condensed Player Name */}
              <h2
                className="font-display font-black tracking-wider uppercase text-center w-full truncate leading-none"
                style={{
                  fontSize: user.login.length > 13 ? '8.8cqw' : '10.8cqw',
                  color: theme.textDark,
                  letterSpacing: '0.04em',
                }}
                title={user.name || user.login}
              >
                {(user.name || user.login).toUpperCase()}
              </h2>

              {/* Thin Horizontal Divider Line right below the name */}
              <div
                className="w-full h-[0.25cqw] mt-[1cqw] rounded-full"
                style={{ backgroundColor: theme.dividerColor }}
              />
            </div>
          </div>

          {/* ======================================================
              LOWER SECTION: THE 6 STATS SCORECARD GRID
             ====================================================== */}
          <div className="relative w-full px-[7cqw] py-[1cqw] z-20">
            {/* Center Vertical Divider Line between column 1 and column 2 */}
            <div
              className="absolute inset-y-[1cqw] left-1/2 -translate-x-1/2 w-[0.25cqw] rounded-full"
              style={{ backgroundColor: theme.dividerColor }}
            />

            <div className="grid grid-cols-2 gap-x-[8cqw] gap-y-[0.6cqw]">
              {/* Row 1 */}
              <div className="flex items-center justify-start gap-[2cqw]">
                <span
                  className="font-display font-extrabold leading-none text-left"
                  style={{ fontSize: '9.2cqw', color: theme.textDark }}
                >
                  {stats.bat}
                </span>
                <span
                  className="font-display font-extrabold tracking-wider leading-none text-left"
                  style={{ fontSize: '8.4cqw', color: theme.textDark }}
                >
                  BAT
                </span>
              </div>

              <div className="flex items-center justify-start gap-[2cqw] pl-[2cqw]">
                <span
                  className="font-display font-extrabold leading-none text-left"
                  style={{ fontSize: '9.2cqw', color: theme.textDark }}
                >
                  {stats.bwl}
                </span>
                <span
                  className="font-display font-extrabold tracking-wider leading-none text-left"
                  style={{ fontSize: '8.4cqw', color: theme.textDark }}
                >
                  BWL
                </span>
              </div>

              {/* Row 2 */}
              <div className="flex items-center justify-start gap-[2cqw]">
                <span
                  className="font-display font-extrabold leading-none text-left"
                  style={{ fontSize: '9.2cqw', color: theme.textDark }}
                >
                  {stats.fld}
                </span>
                <span
                  className="font-display font-extrabold tracking-wider leading-none text-left"
                  style={{ fontSize: '8.4cqw', color: theme.textDark }}
                >
                  FLD
                </span>
              </div>

              <div className="flex items-center justify-start gap-[2cqw] pl-[2cqw]">
                <span
                  className="font-display font-extrabold leading-none text-left"
                  style={{ fontSize: '9.2cqw', color: theme.textDark }}
                >
                  {stats.fit}
                </span>
                <span
                  className="font-display font-extrabold tracking-wider leading-none text-left"
                  style={{ fontSize: '8.4cqw', color: theme.textDark }}
                >
                  FIT
                </span>
              </div>

              {/* Row 3 */}
              <div className="flex items-center justify-start gap-[2cqw]">
                <span
                  className="font-display font-extrabold leading-none text-left"
                  style={{ fontSize: '9.2cqw', color: theme.textDark }}
                >
                  {stats.spd}
                </span>
                <span
                  className="font-display font-extrabold tracking-wider leading-none text-left"
                  style={{ fontSize: '8.4cqw', color: theme.textDark }}
                >
                  SPD
                </span>
              </div>

              <div className="flex items-center justify-start gap-[2cqw] pl-[2cqw]">
                <span
                  className="font-display font-extrabold leading-none text-left"
                  style={{ fontSize: '9.2cqw', color: theme.textDark }}
                >
                  {stats.exp}
                </span>
                <span
                  className="font-display font-extrabold tracking-wider leading-none text-left"
                  style={{ fontSize: '8.4cqw', color: theme.textDark }}
                >
                  EXP
                </span>
              </div>
            </div>
          </div>

          {/* ======================================================
              BOTTOM APEX: ROUND HOLOGRAM AUTHENTICITY STICKER
             ====================================================== */}
          <div className="relative flex justify-center items-center pb-[0.8cqw] z-30">
            <div
              className="flex items-center justify-center w-[8.2cqw] h-[8.2cqw] rounded-full bg-white border border-black/25 shadow-lg transform -rotate-12 hover:rotate-0 transition-transform duration-300"
              style={{
                boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
              }}
              title="GitCric Official Authenticity Seal"
            >
              <div className="w-[7.2cqw] h-[7.2cqw] rounded-full border border-dashed border-black/30 flex items-center justify-center bg-gradient-to-tr from-gray-100 to-white">
                <span className="font-display font-black text-[3.8cqw] text-black leading-none">
                  🏏
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
