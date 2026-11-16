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

      setGlarePos({ x: px, y: py, opacity: 0.5 });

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
        // Exact gitfut Icon / White-Gold Plaque Card from user image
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
          watermark: 'rgba(90, 72, 30, 0.04)',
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
          watermark: 'rgba(93, 73, 30, 0.04)',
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
          watermark: 'rgba(30, 41, 59, 0.04)',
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
          watermark: 'rgba(74, 37, 16, 0.04)',
        };
    }
  };

  const theme = getTierTheme(tier);

  // SVG Silhouette Path for FUT card (Top curved crown, straight sides, gentle curved bottom V-point)
  // ViewBox: 0 0 540 850
  const cardPath = `
    M 36,92
    C 45,70 120,52 200,42
    C 240,36 270,16 270,16
    C 270,16 300,36 340,42
    C 420,52 495,70 504,92
    C 516,118 516,150 516,180
    L 516,730
    C 516,750 498,768 478,776
    L 278,838
    C 272,840 268,840 262,838
    L 62,776
    C 42,768 24,750 24,730
    L 24,180
    C 24,150 24,118 36,92
    Z
  `;

  // Inner inset path for the double border
  const innerPath = `
    M 42,98
    C 50,78 122,60 200,50
    C 240,44 270,26 270,26
    C 270,26 300,44 340,50
    C 418,60 490,78 498,98
    C 508,122 508,150 508,180
    L 508,725
    C 508,742 492,758 474,766
    L 276,828
    C 272,829 268,829 264,828
    L 66,766
    C 48,758 32,742 32,725
    L 32,180
    C 32,150 32,122 42,98
    Z
  `;

  const clipId = `gitfut-clip-${cardId}`;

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
      className={`relative w-full aspect-[540/850] select-none perspective-1000 transition-shadow duration-300 ${className}`}
    >
      {/* SVG ClipPath for internal layers */}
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

      {/* THE VECTOR SVG CARD FRAME & CHASSIS (Anti-aliased, exact replica of gitfut card) */}
      <svg
        viewBox="0 0 540 850"
        className="w-full h-full drop-shadow-[0_20px_45px_rgba(0,0,0,0.5)]"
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

        {/* Background Faint Watermark Outline "CRIC" / "GIT" */}
        <g opacity="0.045" stroke="#5A481E" strokeWidth="6" fill="none">
          <text
            x="48"
            y="420"
            fontFamily="var(--font-bebas), sans-serif"
            fontSize="180"
            fontWeight="900"
            letterSpacing="6"
          >
            CRIC
          </text>
        </g>

        {/* Top Center Golden Laurel Crest & 3 Stars */}
        <g transform="translate(270, 72)" fill={theme.laurelColor} stroke={theme.laurelColor}>
          {/* 3 Stars */}
          <polygon points="-18,-24 -16,-19 -11,-19 -15,-16 -13,-11 -18,-14 -23,-11 -21,-16 -25,-19 -20,-19" stroke="none" />
          <polygon points="0,-27 2.5,-21 8,-21 3.5,-17.5 5.5,-12 0,-15.5 -5.5,-12 -3.5,-17.5 -8,-21 -2.5,-21" stroke="none" />
          <polygon points="18,-24 20,-19 25,-19 21,-16 23,-11 18,-14 13,-11 15,-16 11,-19 16,-19" stroke="none" />

          {/* Cricket Ball in center */}
          <circle cx="0" cy="0" r="14" fill="none" strokeWidth="2.2" />
          {/* Seam curves */}
          <path d="M-9,-9 C-2,0 0,6 9,9" fill="none" strokeWidth="1.8" strokeDasharray="2 1.5" />
          <path d="M-9,-3 C-2,4 0,9 6,11" fill="none" strokeWidth="1.8" strokeDasharray="2 1.5" />

          {/* Laurel Leaves left & right */}
          <path
            d="M-18,-6 C-24,-2 -26,8 -16,14 C-24,10 -26,0 -18,-6 Z
               M-14,6 C-22,12 -20,20 -10,24 C-18,18 -18,10 -14,6 Z
               M18,-6 C24,-2 26,8 16,14 C24,10 26,0 18,-6 Z
               M14,6 C22,12 20,20 10,24 C18,18 18,10 14,6 Z"
            stroke="none"
          />
        </g>
      </svg>

      {/* ========================================================
          HTML CONTENT LAYER OVERLAY (Exact 1:1 Layout with cqw)
         ======================================================== */}
      <div
        className="absolute inset-0 [container-type:inline-size] pointer-events-none"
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
            UPPER SECTION: LEFT PILLAR + RIGHT CUTOUT AVATAR
           ====================================================== */}
        <div className="absolute top-[10cqw] left-[6cqw] right-[6cqw] h-[45cqw] flex justify-between items-start">
          
          {/* LEFT PILLAR STACK:
              1. Rating (93)
              2. Position (RW / BAT / ALL)
              3. Horizontal Line
              4. Country Flag (India / US / etc.)
              5. Horizontal Line
              6. Language Box (JS / TS / PY)
          */}
          <div className="flex flex-col items-center w-[16cqw] pt-[1.5cqw]">
            
            {/* 1. Rating Number (e.g. 93, 96) */}
            <span
              className="font-display font-extrabold leading-[0.82] tracking-tighter text-center"
              style={{
                fontSize: '18cqw',
                color: theme.textGold,
              }}
            >
              {stats.ovr}
            </span>

            {/* 2. Position Code (e.g. RW, ALL, BAT, BWL, WK, CAP) */}
            <span
              className="font-display font-bold uppercase tracking-wider text-center mt-[0.8cqw] leading-none"
              style={{
                fontSize: '8.4cqw',
                color: theme.textGold,
              }}
            >
              {position}
            </span>

            {/* 3. Horizontal Separator Line below Position */}
            <div
              className="w-[11.5cqw] h-[0.25cqw] my-[1.6cqw] rounded-full"
              style={{ backgroundColor: theme.dividerColor }}
            />

            {/* 4. Country Flag (Crisp rectangle with thin border) */}
            <div className="w-[12.5cqw] h-[8cqw] rounded-[0.4cqw] overflow-hidden shadow-xs border border-black/20 bg-white flex items-center justify-center">
              <img
                src={flagUrl}
                alt={countryCode || 'Flag'}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* 5. Horizontal Separator Line below Flag */}
            <div
              className="w-[11.5cqw] h-[0.25cqw] my-[1.6cqw] rounded-full"
              style={{ backgroundColor: theme.dividerColor }}
            />

            {/* 6. Language Box (Yellow JS, Blue TS, etc.) */}
            <div
              className="w-[10.5cqw] h-[10.5cqw] rounded-[1cqw] flex items-center justify-center shadow-xs border border-black/15 font-mono-code font-black text-center"
              style={{
                backgroundColor: langDetails.bg,
                color: langDetails.text,
                fontSize: langDetails.code.length > 2 ? '3.4cqw' : '4.6cqw',
                lineHeight: 1,
              }}
            >
              {langDetails.code}
            </div>

          </div>

          {/* RIGHT PLAYER AVATAR CUTOUT */}
          <div className="relative w-[48cqw] h-[45cqw] mr-[1cqw] flex items-center justify-center">
            {/* Avatar Mask: Soft bottom fade */}
            <div
              className="relative w-full h-full overflow-hidden"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 80% 88% at 50% 48%, black 70%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 80% 88% at 50% 48%, black 70%, transparent 100%)',
              }}
            >
              <Image
                src={user.avatar_url}
                alt={`${user.login} avatar`}
                fill
                sizes="(max-width: 768px) 320px, 460px"
                priority
                className="object-cover object-center filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.22)]"
              />
            </div>
          </div>

        </div>

        {/* ======================================================
            MIDDLE SECTION: PLAYER NAME & DIVIDER LINE
           ====================================================== */}
        <div className="absolute top-[55cqw] inset-x-[6cqw] flex flex-col items-center">
          {/* Player Name in bold condensed uppercase */}
          <h2
            className="font-display font-black tracking-widest uppercase text-center w-full truncate leading-none px-[2cqw]"
            style={{
              fontSize: user.login.length > 12 ? '8.8cqw' : '11.4cqw',
              color: theme.textDark,
              letterSpacing: '0.04em',
            }}
            title={user.name || user.login}
          >
            {(user.name || user.login).toUpperCase()}
          </h2>

          {/* Thin Horizontal Divider Line spanning across stats */}
          <div
            className="w-[78cqw] h-[0.25cqw] mt-[2cqw] rounded-full"
            style={{ backgroundColor: theme.dividerColor }}
          />
        </div>

        {/* ======================================================
            LOWER SECTION: THE 6 STATS SCORECARD
           ====================================================== */}
        <div className="absolute top-[65cqw] inset-x-[8cqw] h-[19cqw]">
          {/* Vertical Divider Line between Left & Right Columns */}
          <div
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[0.25cqw] rounded-full"
            style={{ backgroundColor: theme.dividerColor }}
          />

          <div className="w-full h-full grid grid-cols-2">
            
            {/* Left Column: BAT, BWL, FLD (or PAC, SHO, PAS) */}
            <div className="flex flex-col justify-between pr-[4cqw] pl-[2cqw]">
              {/* Row 1 */}
              <div className="flex items-baseline justify-start gap-[2cqw]">
                <span
                  className="font-display font-black leading-none text-left"
                  style={{ fontSize: '8.4cqw', color: theme.textDark }}
                >
                  {stats.bat}
                </span>
                <span
                  className="font-display font-bold tracking-wider leading-none text-left"
                  style={{ fontSize: '7.2cqw', color: theme.textGold }}
                >
                  BAT
                </span>
              </div>

              {/* Row 2 */}
              <div className="flex items-baseline justify-start gap-[2cqw]">
                <span
                  className="font-display font-black leading-none text-left"
                  style={{ fontSize: '8.4cqw', color: theme.textDark }}
                >
                  {stats.bwl}
                </span>
                <span
                  className="font-display font-bold tracking-wider leading-none text-left"
                  style={{ fontSize: '7.2cqw', color: theme.textGold }}
                >
                  BWL
                </span>
              </div>

              {/* Row 3 */}
              <div className="flex items-baseline justify-start gap-[2cqw]">
                <span
                  className="font-display font-black leading-none text-left"
                  style={{ fontSize: '8.4cqw', color: theme.textDark }}
                >
                  {stats.fld}
                </span>
                <span
                  className="font-display font-bold tracking-wider leading-none text-left"
                  style={{ fontSize: '7.2cqw', color: theme.textGold }}
                >
                  FLD
                </span>
              </div>
            </div>

            {/* Right Column: FIT, SPD, EXP (or DRI, DEF, PHY) */}
            <div className="flex flex-col justify-between pl-[5cqw] pr-[1cqw]">
              {/* Row 1 */}
              <div className="flex items-baseline justify-start gap-[2cqw]">
                <span
                  className="font-display font-black leading-none text-left"
                  style={{ fontSize: '8.4cqw', color: theme.textDark }}
                >
                  {stats.fit}
                </span>
                <span
                  className="font-display font-bold tracking-wider leading-none text-left"
                  style={{ fontSize: '7.2cqw', color: theme.textGold }}
                >
                  FIT
                </span>
              </div>

              {/* Row 2 */}
              <div className="flex items-baseline justify-start gap-[2cqw]">
                <span
                  className="font-display font-black leading-none text-left"
                  style={{ fontSize: '8.4cqw', color: theme.textDark }}
                >
                  {stats.spd}
                </span>
                <span
                  className="font-display font-bold tracking-wider leading-none text-left"
                  style={{ fontSize: '7.2cqw', color: theme.textGold }}
                >
                  SPD
                </span>
              </div>

              {/* Row 3 */}
              <div className="flex items-baseline justify-start gap-[2cqw]">
                <span
                  className="font-display font-black leading-none text-left"
                  style={{ fontSize: '8.4cqw', color: theme.textDark }}
                >
                  {stats.exp}
                </span>
                <span
                  className="font-display font-bold tracking-wider leading-none text-left"
                  style={{ fontSize: '7.2cqw', color: theme.textGold }}
                >
                  EXP
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* ======================================================
            BOTTOM EMBLEM: MINI GOLDEN LAUREL / CRICKET EMBLEM
           ====================================================== */}
        <div className="absolute bottom-[2.5cqw] inset-x-0 flex items-center justify-center gap-[2cqw] opacity-70">
          <div className="w-[8cqw] h-[0.25cqw] rounded-full" style={{ backgroundColor: theme.dividerColor }} />
          <div className="flex items-center gap-[0.8cqw] text-[3.6cqw]" style={{ color: theme.laurelColor }}>
            <span>🏏</span>
          </div>
          <div className="w-[8cqw] h-[0.25cqw] rounded-full" style={{ backgroundColor: theme.dividerColor }} />
        </div>

      </div>
    </div>
  );
}
