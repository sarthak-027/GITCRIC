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
    topLanguage,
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

      setGlarePos({ x: px, y: py, opacity: 0.45 });

      if (enableTilt) {
        const rotateX = -((y - centerY) / centerY) * 10;
        const rotateY = ((x - centerX) / centerX) * 10;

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
    setGlarePos((prev) => ({ ...prev, opacity: 0.35 }));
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

  // Flag URL from FlagCDN
  const flagUrl = countryCode && countryCode.length === 2
    ? `https://flagcdn.com/w80/${countryCode.toLowerCase()}.png`
    : 'https://flagcdn.com/w80/in.png';

  // Language pill color & code
  const getLanguageDetails = (lang: string) => {
    const l = (lang || '').toLowerCase();
    if (l.includes('javascript') || l === 'js') return { code: 'JS', bg: '#F7DF1E', text: '#000000' };
    if (l.includes('typescript') || l === 'ts') return { code: 'TS', bg: '#3178C6', text: '#FFFFFF' };
    if (l.includes('python') || l === 'py') return { code: 'PY', bg: '#3776AB', text: '#FFFFFF' };
    if (l.includes('rust') || l === 'rs') return { code: 'RS', bg: '#DEA584', text: '#000000' };
    if (l.includes('c++') || l === 'cpp') return { code: 'C++', bg: '#00599C', text: '#FFFFFF' };
    if (l === 'c') return { code: 'C', bg: '#555555', text: '#FFFFFF' };
    if (l.includes('go')) return { code: 'GO', bg: '#00ADD8', text: '#FFFFFF' };
    if (l.includes('java')) return { code: 'JV', bg: '#EA2D2E', text: '#FFFFFF' };
    if (l.includes('php')) return { code: 'PHP', bg: '#777BB4', text: '#FFFFFF' };
    if (l.includes('ruby')) return { code: 'RB', bg: '#CC342D', text: '#FFFFFF' };
    if (l.includes('swift')) return { code: 'SW', bg: '#F05138', text: '#FFFFFF' };
    if (l.includes('kotlin')) return { code: 'KT', bg: '#7F52FF', text: '#FFFFFF' };
    if (l.includes('html')) return { code: 'HTML', bg: '#E34F26', text: '#FFFFFF' };
    if (l.includes('css')) return { code: 'CSS', bg: '#1572B6', text: '#FFFFFF' };
    return {
      code: (lang || 'DEV').slice(0, 3).toUpperCase(),
      bg: '#E2E8F0',
      text: '#0F172A',
    };
  };

  const langDetails = getLanguageDetails(topLanguage);

  // Card Palette based on Tier (matches gitfut Icon / Gold / Silver / Bronze cards)
  const getTierTheme = (t: Tier) => {
    switch (t) {
      case 'Legend':
      default:
        return {
          cardBg: 'linear-gradient(180deg, #FFFFFF 0%, #FAF8F5 40%, #F1EDE4 100%)',
          outerBorder: '#5c4820',
          middleBorder: '#e0c98b',
          innerBorder: '#8e7743',
          textGold: '#5A481E',
          textDark: '#56441b',
          dividerColor: 'rgba(90, 72, 30, 0.28)',
          laurelColor: '#937b42',
          cardGlow: 'rgba(218, 185, 110, 0.45)',
        };
      case 'Gold':
        return {
          cardBg: 'linear-gradient(180deg, #FFFFFF 0%, #FDFBF7 45%, #F5EFE0 100%)',
          outerBorder: '#6d5524',
          middleBorder: '#ebd696',
          innerBorder: '#998147',
          textGold: '#5D491E',
          textDark: '#57441a',
          dividerColor: 'rgba(93, 73, 30, 0.28)',
          laurelColor: '#998147',
          cardGlow: 'rgba(235, 195, 95, 0.4)',
        };
      case 'Silver':
        return {
          cardBg: 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 45%, #EBF0F5 100%)',
          outerBorder: '#334155',
          middleBorder: '#cbd5e1',
          innerBorder: '#64748b',
          textGold: '#1e293b',
          textDark: '#0f172a',
          dividerColor: 'rgba(30, 41, 59, 0.25)',
          laurelColor: '#64748b',
          cardGlow: 'rgba(148, 163, 184, 0.35)',
        };
      case 'Bronze':
        return {
          cardBg: 'linear-gradient(180deg, #FFFFFF 0%, #FDF8F4 45%, #F7ECE3 100%)',
          outerBorder: '#583018',
          middleBorder: '#e8bda0',
          innerBorder: '#91532f',
          textGold: '#4a2510',
          textDark: '#3d1c0b',
          dividerColor: 'rgba(74, 37, 16, 0.25)',
          laurelColor: '#8a4e2c',
          cardGlow: 'rgba(184, 115, 75, 0.35)',
        };
    }
  };

  const theme = getTierTheme(tier);

  // Symmetrical SVG Card Outline (Aspect Ratio: 540 x 810)
  const cardPath = `
    M 34,70
    C 45,54 120,40 195,30
    C 235,24 270,10 270,10
    C 270,10 305,24 345,30
    C 420,40 495,54 506,70
    C 516,86 516,115 516,150
    L 516,690
    C 516,715 498,735 476,745
    L 278,802
    C 272,804 268,804 262,802
    L 64,745
    C 42,735 24,715 24,690
    L 24,150
    C 24,115 24,86 34,70
    Z
  `;

  // Inner Pinstripe Path
  const innerPath = `
    M 40,76
    C 50,60 122,46 195,36
    C 235,30 270,18 270,18
    C 270,18 305,30 345,36
    C 418,46 490,60 500,76
    C 508,92 508,118 508,150
    L 508,685
    C 508,708 492,725 472,735
    L 276,792
    C 272,793 268,793 264,792
    L 68,735
    C 48,725 32,708 32,685
    L 32,150
    C 32,118 32,92 40,76
    Z
  `;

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
      className={`relative w-full aspect-[540/810] select-none perspective-1000 transition-shadow duration-300 ${className}`}
    >
      {/* SVG ClipPath for the inner card area */}
      <svg width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <clipPath id={clipId}>
            <path d={innerPath} />
          </clipPath>
        </defs>
      </svg>

      {/* Atmospheric Ambient Glow behind card */}
      <div
        className="absolute -inset-4 blur-2xl pointer-events-none transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle, ${theme.cardGlow} 0%, transparent 72%)`,
          opacity: isHovered ? 0.9 : 0.5,
        }}
      />

      {/* SVG CARD FRAME WITH GOLD BORDERS & LAUREL */}
      <svg
        viewBox="0 0 540 810"
        className="absolute inset-0 w-full h-full drop-shadow-[0_20px_45px_rgba(0,0,0,0.5)] pointer-events-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Card Base Background Gradient */}
          <linearGradient id={`cardBg-${cardId}`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#FAF7F2" />
            <stop offset="70%" stopColor="#F3EFE6" />
            <stop offset="100%" stopColor="#ECE6D8" />
          </linearGradient>

          {/* Outer Gold Border Gradient */}
          <linearGradient id={`goldBorder-${cardId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D8C28A" />
            <stop offset="25%" stopColor="#967F47" />
            <stop offset="50%" stopColor="#5A471C" />
            <stop offset="75%" stopColor="#967F47" />
            <stop offset="100%" stopColor="#CFB980" />
          </linearGradient>

          {/* Inner Pinstripe Gradient */}
          <linearGradient id={`pinstripe-${cardId}`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#B39B60" />
            <stop offset="50%" stopColor="#7E6832" />
            <stop offset="100%" stopColor="#55441A" />
          </linearGradient>
        </defs>

        {/* Outer Heavy Gold Rim */}
        <path
          d={cardPath}
          fill={`url(#cardBg-${cardId})`}
          stroke={`url(#goldBorder-${cardId})`}
          strokeWidth="10"
          strokeLinejoin="round"
        />

        {/* Inner Gold Pinstripe Border */}
        <path
          d={innerPath}
          fill="none"
          stroke={`url(#pinstripe-${cardId})`}
          strokeWidth="2"
          strokeLinejoin="round"
          opacity="0.8"
        />

        {/* Faint Outline Watermark "CRIC" */}
        <g opacity="0.04" stroke="#5A481E" strokeWidth="6" fill="none">
          <text
            x="50"
            y="410"
            fontFamily="var(--font-bebas), sans-serif"
            fontSize="175"
            fontWeight="900"
            letterSpacing="6"
          >
            CRIC
          </text>
        </g>

        {/* Top Center Golden Laurel Crest & 3 Stars */}
        <g transform="translate(270, 60)" fill={theme.laurelColor} stroke={theme.laurelColor}>
          {/* 3 Stars */}
          <polygon points="-16,-22 -14,-17 -9,-17 -13,-14 -11,-9 -16,-12 -21,-9 -19,-14 -23,-17 -18,-17" stroke="none" />
          <polygon points="0,-25 2.5,-19 8,-19 3.5,-15.5 5.5,-10 0,-13.5 -5.5,-10 -3.5,-15.5 -8,-19 -2.5,-19" stroke="none" />
          <polygon points="16,-22 18,-17 23,-17 19,-14 21,-9 16,-12 11,-9 13,-14 9,-17 14,-17" stroke="none" />

          {/* Ball & Seam */}
          <circle cx="0" cy="0" r="13" fill="none" strokeWidth="2.2" />
          <path d="M-8,-8 C-2,0 0,6 8,8" fill="none" strokeWidth="1.8" strokeDasharray="2 1.5" />
          <path d="M-8,-3 C-2,4 0,9 6,11" fill="none" strokeWidth="1.8" strokeDasharray="2 1.5" />

          {/* Laurel Leaves left & right */}
          <path
            d="M-16,-5 C-22,-1 -24,8 -14,13 C-22,9 -24,0 -16,-5 Z
               M-12,6 C-20,11 -18,19 -9,22 C-16,17 -16,9 -12,6 Z
               M16,-5 C22,-1 24,8 14,13 C22,9 24,0 16,-5 Z
               M12,6 C20,11 18,19 9,22 C16,17 16,9 12,6 Z"
            stroke="none"
          />
        </g>
      </svg>

      {/* ========================================================
          HTML CONTENT LAYER: PROPORTIONAL FLEXBOX (NO VERTICAL DRIFT)
         ======================================================== */}
      <div
        className="relative z-10 w-full h-full flex flex-col justify-between pt-[7%] px-[8%] pb-[5%] [container-type:inline-size]"
        style={{ color: theme.textDark }}
      >
        {/* INTERACTIVE SPECULAR FOIL LIGHT (Appears smoothly on hover) */}
        <div
          className="absolute inset-0 pointer-events-none mix-blend-overlay transition-opacity duration-300"
          style={{
            opacity: glarePos.opacity,
            clipPath: `url(#${clipId})`,
            background: `radial-gradient(circle 380px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.6) 0%, rgba(240, 220, 150, 0.25) 35%, transparent 70%)`,
          }}
        />

        {/* ======================================================
            1. TOP SECTION (50% of card height):
               Left: Rating, Position, Flag, Language
               Right: Cutout Avatar with smooth oval fade
           ====================================================== */}
        <div className="flex-1 flex justify-between items-center w-full min-h-0 pt-2">
          
          {/* LEFT PILLAR STACK */}
          <div className="flex flex-col items-center justify-center w-[24%] shrink-0">
            
            {/* Rating Number */}
            <span
              className="font-display font-extrabold leading-[0.8] tracking-tighter text-center"
              style={{
                fontSize: '13cqw',
                color: theme.textGold,
              }}
            >
              {stats.ovr}
            </span>

            {/* Position Code */}
            <span
              className="font-display font-bold uppercase tracking-wider text-center mt-1 leading-none"
              style={{
                fontSize: '5.8cqw',
                color: theme.textGold,
              }}
            >
              {position}
            </span>

            {/* Divider Line 1 */}
            <div
              className="w-[9cqw] h-[1.5px] my-1.5 rounded-full"
              style={{ backgroundColor: theme.dividerColor }}
            />

            {/* Country Flag */}
            <div className="w-[10cqw] h-[6.5cqw] rounded-[2px] overflow-hidden shadow-xs border border-black/20 bg-white flex items-center justify-center shrink-0">
              <img
                src={flagUrl}
                alt={countryCode || 'Flag'}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Divider Line 2 */}
            <div
              className="w-[9cqw] h-[1.5px] my-1.5 rounded-full"
              style={{ backgroundColor: theme.dividerColor }}
            />

            {/* Language Box */}
            <div
              className="w-[8.5cqw] h-[8.5cqw] rounded-[3px] flex items-center justify-center shadow-xs border border-black/15 font-mono-code font-black text-center shrink-0"
              style={{
                backgroundColor: langDetails.bg,
                color: langDetails.text,
                fontSize: langDetails.code.length > 2 ? '2.8cqw' : '3.8cqw',
                lineHeight: 1,
              }}
            >
              {langDetails.code}
            </div>

          </div>

          {/* RIGHT PLAYER AVATAR CUTOUT */}
          <div className="relative w-[70%] h-full flex items-center justify-center overflow-hidden">
            <div
              className="relative w-[92%] h-[92%]"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 72% 82% at 50% 46%, black 65%, transparent 96%)',
                maskImage:
                  'radial-gradient(ellipse 72% 82% at 50% 46%, black 65%, transparent 96%)',
              }}
            >
              <Image
                src={user.avatar_url}
                alt={`${user.login} avatar`}
                fill
                sizes="(max-width: 768px) 320px, 460px"
                priority
                className="object-cover object-center filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.2)]"
              />
            </div>
          </div>

        </div>

        {/* ======================================================
            2. MIDDLE SECTION: PLAYER NAME & HORIZONTAL LINE
           ====================================================== */}
        <div className="w-full py-1.5 flex flex-col items-center justify-center shrink-0">
          <h2
            className="font-display font-black tracking-widest uppercase text-center w-full truncate leading-none px-2"
            style={{
              fontSize: user.login.length > 14 ? '6.8cqw' : '8.6cqw',
              color: theme.textDark,
              letterSpacing: '0.04em',
            }}
            title={user.name || user.login}
          >
            {(user.name || user.login).toUpperCase()}
          </h2>

          {/* Horizontal Divider Line */}
          <div
            className="w-[80%] h-[1.5px] mt-2 rounded-full"
            style={{ backgroundColor: theme.dividerColor }}
          />
        </div>

        {/* ======================================================
            3. LOWER SECTION (32% of card height):
               The 6 Stats Scorecard filling the lower area!
           ====================================================== */}
        <div className="relative w-full h-[28%] flex items-center justify-center py-1">
          {/* Vertical Divider Line between Left & Right Columns */}
          <div
            className="absolute inset-y-1 left-1/2 -translate-x-1/2 w-[1.5px] rounded-full"
            style={{ backgroundColor: theme.dividerColor }}
          />

          <div className="w-full h-full grid grid-cols-2">
            
            {/* Left Column: BAT, BWL, FLD */}
            <div className="flex flex-col justify-around pr-[6cqw] pl-[3cqw]">
              <div className="flex items-baseline justify-start gap-2">
                <span className="font-display font-black text-[6.2cqw] leading-none" style={{ color: theme.textDark }}>
                  {stats.bat}
                </span>
                <span className="font-display font-bold tracking-wider text-[5.2cqw] leading-none" style={{ color: theme.textGold }}>
                  BAT
                </span>
              </div>

              <div className="flex items-baseline justify-start gap-2">
                <span className="font-display font-black text-[6.2cqw] leading-none" style={{ color: theme.textDark }}>
                  {stats.bwl}
                </span>
                <span className="font-display font-bold tracking-wider text-[5.2cqw] leading-none" style={{ color: theme.textGold }}>
                  BWL
                </span>
              </div>

              <div className="flex items-baseline justify-start gap-2">
                <span className="font-display font-black text-[6.2cqw] leading-none" style={{ color: theme.textDark }}>
                  {stats.fld}
                </span>
                <span className="font-display font-bold tracking-wider text-[5.2cqw] leading-none" style={{ color: theme.textGold }}>
                  FLD
                </span>
              </div>
            </div>

            {/* Right Column: FIT, SPD, EXP */}
            <div className="flex flex-col justify-around pl-[7cqw] pr-[2cqw]">
              <div className="flex items-baseline justify-start gap-2">
                <span className="font-display font-black text-[6.2cqw] leading-none" style={{ color: theme.textDark }}>
                  {stats.fit}
                </span>
                <span className="font-display font-bold tracking-wider text-[5.2cqw] leading-none" style={{ color: theme.textGold }}>
                  FIT
                </span>
              </div>

              <div className="flex items-baseline justify-start gap-2">
                <span className="font-display font-black text-[6.2cqw] leading-none" style={{ color: theme.textDark }}>
                  {stats.spd}
                </span>
                <span className="font-display font-bold tracking-wider text-[5.2cqw] leading-none" style={{ color: theme.textGold }}>
                  SPD
                </span>
              </div>

              <div className="flex items-baseline justify-start gap-2">
                <span className="font-display font-black text-[6.2cqw] leading-none" style={{ color: theme.textDark }}>
                  {stats.exp}
                </span>
                <span className="font-display font-bold tracking-wider text-[5.2cqw] leading-none" style={{ color: theme.textGold }}>
                  EXP
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* ======================================================
            4. BOTTOM APEX EMBLEM
           ====================================================== */}
        <div className="w-full flex items-center justify-center gap-2 opacity-75 pb-1 shrink-0">
          <div className="w-8 h-[1px] rounded-full" style={{ backgroundColor: theme.dividerColor }} />
          <span className="text-[3.2cqw]">🏏</span>
          <div className="w-8 h-[1px] rounded-full" style={{ backgroundColor: theme.dividerColor }} />
        </div>

      </div>
    </div>
  );
}
