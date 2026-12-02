// components/CricketCard.tsx
'use client';

import React, { useId, useRef, useState } from 'react';
import { ProfileCardData } from '@/lib/types';

export interface CricketCardProps {
  cardData?: ProfileCardData;
  ovr?: number;
  position?: 'BAT' | 'BWL' | 'ALL' | 'WK' | 'CAP';
  name?: string;
  avatarUrl?: string;
  flagUrl?: string;
  language?: string;
  bat?: number;
  bwl?: number;
  fld?: number;
  fit?: number;
  spd?: number;
  exp?: number;
  tier?: 'LEGEND' | 'GOLD' | 'SILVER' | 'BRONZE' | 'Legend' | 'Gold' | 'Silver' | 'Bronze';
  className?: string;
  cardId?: string;
  enableTilt?: boolean;
}

const SHIELD_OUTER_PATH =
  'M 270 12 L 222 28 L 146 34 C 82 39 30 62 24 98 L 18 148 L 30 176 L 30 610 C 30 698 164 768 270 808 C 376 768 510 698 510 610 L 510 176 L 522 148 L 516 98 C 510 62 458 39 394 34 L 318 28 Z';

const SHIELD_INNER_PATH =
  'M 270 25 L 226 40 L 152 46 C 95 51 46 71 40 104 L 35 146 L 46 172 L 46 604 C 46 684 172 750 270 790 C 368 750 494 684 494 604 L 494 172 L 505 146 L 500 104 C 494 71 445 51 388 46 L 314 40 Z';

// Normalized polygon matching SHIELD_OUTER_PATH for CSS glare & holo clipping
const SHIELD_CLIP_POLYGON =
  'polygon(50% 1.5%, 41.1% 3.4%, 27% 4.1%, 13% 5.8%, 4.4% 12%, 3.3% 18%, 5.5% 21.5%, 5.5% 74.4%, 9.2% 81.7%, 18.8% 88.4%, 32.6% 93.9%, 50% 98.5%, 67.4% 93.9%, 81.2% 88.4%, 90.8% 81.7%, 94.5% 74.4%, 94.5% 21.5%, 96.7% 18%, 95.6% 12%, 87% 5.8%, 73% 4.1%, 58.9% 3.4%)';

export const CricketCard: React.FC<CricketCardProps> = ({
  cardData,
  ovr: propOvr,
  position: propPosition,
  name: propName,
  avatarUrl: propAvatarUrl,
  flagUrl: propFlagUrl,
  language: propLanguage,
  bat: propBat,
  bwl: propBwl,
  fld: propFld,
  fit: propFit,
  spd: propSpd,
  exp: propExp,
  tier: propTier,
  className = '',
  cardId = 'cricket-card',
  enableTilt = true,
}) => {
  const reactId = useId();
  const uid = reactId.replace(/:/g, '');
  const stageRef = useRef<HTMLDivElement>(null);

  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 30,
    active: false,
  });

  // Extract values dynamically from cardData if provided, or fallback to individual props
  const ovr = cardData ? cardData.stats.ovr : (propOvr ?? 93);
  const position = cardData ? cardData.position : (propPosition ?? 'BAT');
  const name = cardData ? (cardData.user.name || cardData.user.login) : (propName ?? 'VASHISHTA');
  const avatarUrl = cardData
    ? cardData.user.avatar_url
    : (propAvatarUrl || 'https://avatars.githubusercontent.com/u/1024025?v=4');

  // Format country flag
  const countryCode = cardData ? (cardData.countryCode || 'in').toLowerCase() : 'in';
  const flagUrl = propFlagUrl || `https://flagcdn.com/w40/${countryCode}.png`;

  // Format programming language
  let language = propLanguage || (cardData ? cardData.topLanguage : 'JS');
  const lowerLang = language.toLowerCase();
  if (lowerLang === 'typescript') language = 'TS';
  else if (lowerLang === 'javascript') language = 'JS';
  else if (lowerLang === 'python') language = 'PY';
  else if (lowerLang === 'rust') language = 'RS';
  else if (lowerLang === 'golang' || lowerLang === 'go') language = 'GO';
  else if (language.length > 3) language = language.slice(0, 3).toUpperCase();
  else language = language.toUpperCase();

  const bat = cardData ? cardData.stats.bat : (propBat ?? 85);
  const bwl = cardData ? cardData.stats.bwl : (propBwl ?? 81);
  const fld = cardData ? cardData.stats.fld : (propFld ?? 82);
  const fit = cardData ? cardData.stats.fit : (propFit ?? 49);
  const spd = cardData ? cardData.stats.spd : (propSpd ?? 85);
  const exp = cardData ? cardData.stats.exp : (propExp ?? 94);

  const rawTier = (cardData ? cardData.tier : (propTier ?? 'LEGEND')).toUpperCase();
  const activeTier =
    rawTier === 'GOLD' || rawTier === 'SILVER' || rawTier === 'BRONZE' ? rawTier : 'LEGEND';

  // Progressive OVR Detail Evolution Flags
  const showCircuitLines = ovr >= 65;
  const showSideWings = ovr >= 75;
  const showHoloLines = ovr >= 80;
  const showRoyalCrown = ovr >= 90;
  const isMythic = ovr >= 95;

  const editionLabel =
    ovr >= 95
      ? 'MYTHIC'
      : ovr >= 90
      ? 'ICON'
      : ovr >= 80
      ? 'ELITE'
      : ovr >= 75
      ? 'APEX'
      : ovr >= 65
      ? 'TITAN'
      : 'EMBER';

  const tierThemes = {
    LEGEND: {
      bgTop: '#170d33',
      bgMid: '#0b1126',
      bgBot: '#060510',
      bevelLight: '#fff6c4',
      bevelMid: '#e6b83a',
      bevelDark: '#7a520c',
      slabColor: '#4a3106',
      neonRim: isMythic ? '#38bdf8' : '#ffd84d',
      circuitColor: '#38bdf8',
      accentColor: '#ffd84d',
      fireOuter: '#f97316',
      fireMid: '#ffd84d',
      fireInner: '#e0f2fe',
      textColor: '#fff8db',
      mutedText: 'rgba(255, 240, 185, 0.82)',
      dividerColor: 'rgba(255, 216, 77, 0.48)',
      glowHex: '#ffd84d',
      glow: 'rgba(255, 216, 77, 0.48)',
      auraColor: 'rgba(56, 189, 248, 0.46)',
      nameplateBg:
        'linear-gradient(90deg, rgba(255,216,77,0.03) 0%, rgba(255,216,77,0.24) 50%, rgba(255,216,77,0.03) 100%)',
      holoGradient:
        'linear-gradient(125deg, rgba(255,216,77,0.26) 0%, rgba(56,189,248,0.24) 35%, rgba(192,132,252,0.22) 65%, rgba(255,255,255,0.28) 100%)',
    },
    GOLD: {
      bgTop: '#291a04',
      bgMid: '#181004',
      bgBot: '#090602',
      bevelLight: '#fef08a',
      bevelMid: '#eab308',
      bevelDark: '#713f12',
      slabColor: '#452406',
      neonRim: '#fde047',
      circuitColor: '#fb923c',
      accentColor: '#facc15',
      fireOuter: '#ea580c',
      fireMid: '#facc15',
      fireInner: '#fef9c3',
      textColor: '#fef9c3',
      mutedText: 'rgba(254, 240, 138, 0.8)',
      dividerColor: 'rgba(250, 204, 21, 0.45)',
      glowHex: '#facc15',
      glow: 'rgba(234, 179, 8, 0.45)',
      auraColor: 'rgba(250, 204, 21, 0.42)',
      nameplateBg:
        'linear-gradient(90deg, rgba(250,204,21,0.03) 0%, rgba(250,204,21,0.22) 50%, rgba(250,204,21,0.03) 100%)',
      holoGradient:
        'linear-gradient(125deg, rgba(253,224,71,0.25) 0%, rgba(251,146,60,0.2) 45%, rgba(255,255,255,0.25) 100%)',
    },
    SILVER: {
      bgTop: '#132136',
      bgMid: '#0d1624',
      bgBot: '#060a12',
      bevelLight: '#f8fafc',
      bevelMid: '#94a3b8',
      bevelDark: '#475569',
      slabColor: '#253142',
      neonRim: '#38bdf8',
      circuitColor: '#7dd3fc',
      accentColor: '#7dd3fc',
      fireOuter: '#0284c7',
      fireMid: '#38bdf8',
      fireInner: '#f0f9ff',
      textColor: '#f8fafc',
      mutedText: 'rgba(226, 232, 240, 0.8)',
      dividerColor: 'rgba(125, 211, 252, 0.4)',
      glowHex: '#38bdf8',
      glow: 'rgba(125, 211, 252, 0.42)',
      auraColor: 'rgba(56, 189, 248, 0.38)',
      nameplateBg:
        'linear-gradient(90deg, rgba(148,163,184,0.04) 0%, rgba(125,211,252,0.18) 50%, rgba(148,163,184,0.04) 100%)',
      holoGradient:
        'linear-gradient(125deg, rgba(125,211,252,0.24) 0%, rgba(248,250,252,0.24) 50%, rgba(56,189,248,0.2) 100%)',
    },
    BRONZE: {
      bgTop: '#261209',
      bgMid: '#180c07',
      bgBot: '#0a0503',
      bevelLight: '#fed7aa',
      bevelMid: '#c87547',
      bevelDark: '#6b3214',
      slabColor: '#3d1c0a',
      neonRim: '#fb923c',
      circuitColor: '#fb923c',
      accentColor: '#fdba74',
      fireOuter: '#c2410c',
      fireMid: '#fb923c',
      fireInner: '#ffedd5',
      textColor: '#ffedd5',
      mutedText: 'rgba(254, 215, 170, 0.8)',
      dividerColor: 'rgba(251, 146, 60, 0.4)',
      glowHex: '#fb923c',
      glow: 'rgba(234, 88, 12, 0.38)',
      auraColor: 'rgba(251, 146, 60, 0.35)',
      nameplateBg:
        'linear-gradient(90deg, rgba(251,146,60,0.03) 0%, rgba(251,146,60,0.18) 50%, rgba(251,146,60,0.03) 100%)',
      holoGradient:
        'linear-gradient(125deg, rgba(251,146,60,0.22) 0%, rgba(248,113,113,0.18) 50%, rgba(255,237,213,0.22) 100%)',
    },
  };

  const theme = tierThemes[activeTier as keyof typeof tierThemes] || tierThemes.LEGEND;

  const langBadgeStyle =
    language === 'JS'
      ? { bg: '#F7DF1E', fg: '#000' }
      : language === 'TS'
      ? { bg: '#3178C6', fg: '#FFF' }
      : language === 'PY'
      ? { bg: '#3776AB', fg: '#FFF' }
      : language === 'RS'
      ? { bg: '#DEA584', fg: '#111' }
      : language === 'GO'
      ? { bg: '#00ADD8', fg: '#FFF' }
      : { bg: '#10B981', fg: '#FFF' };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 32; // -16deg to +16deg
    const rotateX = (0.5 - y) * 28; // -14deg to +14deg

    setTilt({
      rotateX,
      rotateY,
      glareX: x * 100,
      glareY: y * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (!enableTilt) return;
    setTilt({
      rotateX: 0,
      rotateY: 0,
      glareX: 50,
      glareY: 30,
      active: false,
    });
  };

  const leftStats = [
    { label: 'BAT', value: bat },
    { label: 'FLD', value: fld },
    { label: 'SPD', value: spd },
  ];

  const rightStats = [
    { label: 'BWL', value: bwl },
    { label: 'FIT', value: fit },
    { label: 'EXP', value: exp },
  ];

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative select-none ${className}`}
      style={{
        perspective: '1100px',
        width: '100%',
        aspectRatio: '540 / 820',
        background: 'transparent',
      }}
    >
      {/* 3D TRANSFORMABLE CARD BODY — No filter or box-shadow here so preserve-3d stays true and exterior stays 100% transparent */}
      <div
        id={cardId}
        className="relative w-full h-full"
        style={{
          containerType: 'inline-size',
          transformStyle: 'preserve-3d',
          transform: enableTilt
            ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${tilt.active ? 1.05 : 1})`
            : undefined,
          transition: tilt.active
            ? 'transform 0.08s ease-out'
            : 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
          fontFamily: "'Saira Condensed', 'DIN Pro Condensed', 'Oswald', sans-serif",
          background: 'transparent',
        }}
      >
        {/* LAYER -1 (Z = -18px): Shield-Shaped Shadow & Neon Aura (ZERO rectangular edge) */}
        <svg
          viewBox="0 0 540 820"
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          style={{ transform: 'translateZ(-18px)' }}
        >
          <defs>
            <filter id={`shieldAura-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation={isMythic ? '18' : showHoloLines ? '15' : '11'} />
            </filter>
            <filter id={`shieldDrop-${uid}`} x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
          </defs>
          <path
            d={SHIELD_OUTER_PATH}
            fill="#000000"
            opacity="0.72"
            transform="translate(0, 18)"
            filter={`url(#shieldDrop-${uid})`}
          />
          <path
            d={SHIELD_OUTER_PATH}
            fill={theme.glowHex}
            opacity={isMythic ? '0.45' : showHoloLines ? '0.32' : '0.2'}
            filter={`url(#shieldAura-${uid})`}
          />
        </svg>

        {/* LAYER 0 (Z = -10px): 3D Extruded Metallic Slab Edge */}
        <svg
          viewBox="0 0 540 820"
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          style={{ transform: 'translateZ(-10px) scale(1.006)' }}
        >
          <path
            d={SHIELD_OUTER_PATH}
            fill={theme.slabColor}
            stroke={theme.bevelDark}
            strokeWidth="8"
          />
        </svg>

        {/* LAYER 1 (Z = 0px): FC Mobile Armored Shield Core, Circuits & Position Emblem */}
        <svg
          viewBox="0 0 540 820"
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          style={{ transform: 'translateZ(0px)' }}
        >
          <defs>
            <clipPath id={`clip-${uid}`}>
              <path d={SHIELD_OUTER_PATH} />
            </clipPath>

            <linearGradient id={`coreGrad-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor={theme.bgTop} />
              <stop offset="50%" stopColor={theme.bgMid} />
              <stop offset="100%" stopColor={theme.bgBot} />
            </linearGradient>

            <linearGradient id={`armorBevel-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.bevelLight} />
              <stop offset="28%" stopColor={theme.bevelMid} />
              <stop offset="52%" stopColor={theme.bevelDark} />
              <stop offset="76%" stopColor={theme.bevelLight} />
              <stop offset="100%" stopColor={theme.bevelDark} />
            </linearGradient>

            <linearGradient id={`wingGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.bevelLight} />
              <stop offset="50%" stopColor={theme.bevelMid} />
              <stop offset="100%" stopColor={theme.bevelDark} />
            </linearGradient>

            <radialGradient id={`spotlight-${uid}`} cx="62%" cy="30%" r="48%">
              <stop offset="0%" stopColor={theme.accentColor} stopOpacity="0.38" />
              <stop offset="45%" stopColor={theme.neonRim} stopOpacity="0.16" />
              <stop offset="100%" stopColor={theme.bgBot} stopOpacity="0" />
            </radialGradient>

            <linearGradient id={`shard1-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.accentColor} stopOpacity="0.24" />
              <stop offset="100%" stopColor={theme.neonRim} stopOpacity="0" />
            </linearGradient>

            <linearGradient id={`shard2-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={theme.neonRim} stopOpacity="0.22" />
              <stop offset="100%" stopColor={theme.accentColor} stopOpacity="0" />
            </linearGradient>

            <filter id={`neonGlow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <pattern id={`hex-${uid}`} width="24" height="28" patternUnits="userSpaceOnUse">
              <path
                d="M 12 0 L 24 7 L 24 21 L 12 28 L 0 21 L 0 7 Z"
                fill="none"
                stroke="#ffffff"
                strokeOpacity={isMythic ? '0.075' : '0.045'}
                strokeWidth="1"
              />
            </pattern>
          </defs>

          {/* Opaque Shield Base Fill */}
          <path d={SHIELD_OUTER_PATH} fill={`url(#coreGrad-${uid})`} fillOpacity="1" />

          {/* Internal Clipped Artwork */}
          <g clipPath={`url(#clip-${uid})`}>
            {showCircuitLines && (
              <rect x="0" y="0" width="540" height="820" fill={`url(#hex-${uid})`} />
            )}
            <rect x="0" y="0" width="540" height="820" fill={`url(#spotlight-${uid})`} />

            {/* Geometric Prism Shards */}
            <polygon points="270,0 540,120 540,290 190,480" fill={`url(#shard1-${uid})`} />
            <polygon points="0,120 340,260 540,60 540,0 160,0" fill={`url(#shard2-${uid})`} />
            {showHoloLines && (
              <>
                <polygon
                  points="30,450 280,360 510,590 510,740 30,680"
                  fill={`url(#shard1-${uid})`}
                  opacity="0.65"
                />
                <line
                  x1="0"
                  y1="380"
                  x2="540"
                  y2="190"
                  stroke={theme.neonRim}
                  strokeWidth="1.2"
                  opacity="0.22"
                />
              </>
            )}

            {/* Mythic 95+ Radial Laser Starburst Behind Portrait */}
            {isMythic && (
              <g opacity="0.22" stroke={theme.accentColor} strokeWidth="1.5">
                <line x1="330" y1="220" x2="540" y2="60" />
                <line x1="330" y1="220" x2="540" y2="180" />
                <line x1="330" y1="220" x2="540" y2="330" />
                <line x1="330" y1="220" x2="120" y2="0" />
                <line x1="330" y1="220" x2="260" y2="0" />
              </g>
            )}

            {/* Position-Specific Cricket Emblem Watermark (Lower Center) */}
            <g opacity={ovr >= 90 ? '0.16' : '0.1'} stroke={theme.accentColor} strokeWidth="2" fill="none">
              {position === 'BAT' && (
                <>
                  <line x1="230" y1="620" x2="310" y2="750" strokeWidth="4" strokeLinecap="round" />
                  <line x1="310" y1="620" x2="230" y2="750" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="270" cy="655" r="10" />
                </>
              )}
              {position === 'BWL' && (
                <>
                  <circle cx="270" cy="685" r="36" />
                  <path d="M 245 660 Q 270 685 295 710" strokeDasharray="4 4" />
                  <path d="M 210 640 Q 270 605 330 640" opacity="0.7" />
                </>
              )}
              {position === 'ALL' && (
                <>
                  <line x1="235" y1="625" x2="305" y2="745" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="305" y1="625" x2="235" y2="745" strokeWidth="3.5" strokeLinecap="round" />
                  <circle cx="270" cy="685" r="22" />
                </>
              )}
              {position === 'WK' && (
                <>
                  <line x1="250" y1="625" x2="250" y2="748" strokeWidth="3" />
                  <line x1="270" y1="618" x2="270" y2="752" strokeWidth="3" />
                  <line x1="290" y1="625" x2="290" y2="748" strokeWidth="3" />
                  <path d="M 244 622 Q 270 612 296 622" strokeWidth="3" />
                  <path d="M 225 710 Q 270 765 315 710" opacity="0.7" />
                </>
              )}
              {position === 'CAP' && (
                <>
                  <line x1="255" y1="635" x2="255" y2="755" strokeWidth="2.5" />
                  <line x1="270" y1="628" x2="270" y2="760" strokeWidth="2.5" />
                  <line x1="285" y1="635" x2="285" y2="755" strokeWidth="2.5" />
                  <polygon points="235,620 250,595 270,610 290,595 305,620" />
                </>
              )}
            </g>

            {/* Top Crown Energy Beam */}
            <polygon points="180,0 360,0 315,105 225,105" fill={theme.accentColor} opacity="0.12" />
          </g>

          {/* Sculpted Metallic Armor Border */}
          <path
            d={SHIELD_OUTER_PATH}
            fill="none"
            stroke={`url(#armorBevel-${uid})`}
            strokeWidth="10"
          />

          {/* Inner Neon Energy Trim */}
          <path
            d={SHIELD_INNER_PATH}
            fill="none"
            stroke={theme.neonRim}
            strokeWidth={isMythic ? '2.4' : '1.7'}
            opacity={showCircuitLines ? '0.8' : '0.45'}
            filter={showCircuitLines ? `url(#neonGlow-${uid})` : undefined}
          />

          {/* PROGRESSIVE GLOWING CIRCUIT LINES (65+ OVR) */}
          {showCircuitLines && (
            <g
              className="animate-circuit"
              filter={`url(#neonGlow-${uid})`}
              stroke={theme.circuitColor}
              fill="none"
              strokeLinecap="round"
            >
              {/* Left & Right Glowing Channel Lines */}
              <path d="M 42 195 L 42 365 L 54 385 L 54 575" strokeWidth="2.4" />
              <path d="M 498 195 L 498 365 L 486 385 L 486 575" strokeWidth="2.4" />
              {/* Glowing Circuit Nodes */}
              <circle cx="42" cy="195" r="3.5" fill={theme.bevelLight} />
              <circle cx="498" cy="195" r="3.5" fill={theme.bevelLight} />
              <circle cx="54" cy="575" r="3.5" fill={theme.bevelLight} />
              <circle cx="486" cy="575" r="3.5" fill={theme.bevelLight} />

              {/* Lower V-Crest Glowing Accent Lines (80+ OVR) */}
              {showHoloLines && (
                <>
                  <path d="M 78 650 L 145 705 L 220 738" strokeWidth="2.2" opacity="0.85" />
                  <path d="M 462 650 L 395 705 L 320 738" strokeWidth="2.2" opacity="0.85" />
                </>
              )}

              {/* Mythic 95+ Upper Lightning Energy Veins */}
              {isMythic && (
                <>
                  <path d="M 55 88 L 115 62 L 175 68" strokeWidth="2.2" stroke={theme.accentColor} />
                  <path d="M 485 88 L 425 62 L 365 68" strokeWidth="2.2" stroke={theme.accentColor} />
                </>
              )}
            </g>
          )}

          {/* Shoulder Armor Chevrons */}
          <path
            d="M 28 118 L 44 134 L 44 168 L 28 184"
            fill="none"
            stroke={theme.bevelLight}
            strokeWidth="2.5"
            opacity="0.9"
          />
          <path
            d="M 512 118 L 496 134 L 496 168 L 512 184"
            fill="none"
            stroke={theme.bevelLight}
            strokeWidth="2.5"
            opacity="0.9"
          />

          {/* Bottom Apex Diamond Jewel */}
          <polygon
            points="270,774 284,792 270,808 256,792"
            fill={theme.neonRim}
            stroke={theme.bevelLight}
            strokeWidth="1.8"
            filter={showCircuitLines ? `url(#neonGlow-${uid})` : undefined}
          />
        </svg>

        {/* LAYER 1.8 (Z = 18px): 3D SIDE SHOULDER WING ARMOR (75+ OVR, Twin-Blade Wings at 90+) */}
        {showSideWings && (
          <svg
            viewBox="0 0 540 820"
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            style={{ transform: 'translateZ(18px)' }}
          >
            {/* Left Shoulder Wing */}
            <polygon
              points="24,105 -12,132 0,185 26,174"
              fill={`url(#wingGrad-${uid})`}
              stroke={theme.neonRim}
              strokeWidth="1.6"
            />
            {/* Right Shoulder Wing */}
            <polygon
              points="516,105 552,132 540,185 514,174"
              fill={`url(#wingGrad-${uid})`}
              stroke={theme.neonRim}
              strokeWidth="1.6"
            />
            {/* Second Lower Blade Wing for 90+ */}
            {showRoyalCrown && (
              <>
                <polygon
                  points="28,190 -4,212 8,254 29,240"
                  fill={`url(#wingGrad-${uid})`}
                  stroke={theme.accentColor}
                  strokeWidth="1.4"
                />
                <polygon
                  points="512,190 544,212 532,254 511,240"
                  fill={`url(#wingGrad-${uid})`}
                  stroke={theme.accentColor}
                  strokeWidth="1.4"
                />
              </>
            )}
          </svg>
        )}

        {/* LAYER 2 (Z = 8px): Dynamic Holo Foil, Mouse Specular Glare & Diagonal Sheen (Clipped strictly to Shield) */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{
            transform: 'translateZ(8px)',
            clipPath: SHIELD_CLIP_POLYGON,
          }}
        >
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 0.85 : 0.28,
              background: theme.holoGradient,
              mixBlendMode: 'screen',
            }}
          />

          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 0.92 : 0,
              background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0.14) 26%, transparent 62%)`,
              mixBlendMode: 'overlay',
            }}
          />

          <div
            className="absolute -inset-y-1/2 -left-1/2 w-[55%] h-[200%] animate-holo-sheen"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 35%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0.06) 65%, transparent 100%)',
              mixBlendMode: 'screen',
            }}
          />
        </div>

        {/* LAYER 3 (Z = 14px): Glowing Orbital Energy Halo Behind Avatar */}
        <div
          className="absolute rounded-full pointer-events-none animate-aura-pulse"
          style={{
            left: '33%',
            top: '8.5%',
            width: '56%',
            aspectRatio: '1',
            background: `radial-gradient(circle, ${theme.auraColor} 0%, ${theme.glow} 40%, transparent 72%)`,
            border: `${showSideWings ? '0.45cqw' : '0.25cqw'} solid ${theme.neonRim}66`,
          }}
        />

        {/* Extra Rotating Dashed Tech Ring for 75+ OVR */}
        {showSideWings && (
          <div
            className="absolute rounded-full pointer-events-none animate-spin-slow"
            style={{
              left: '31.5%',
              top: '7.5%',
              width: '59%',
              aspectRatio: '1',
              transform: 'translateZ(16px)',
              border: `0.3cqw dashed ${theme.accentColor}66`,
              animationDuration: isMythic ? '14s' : '22s',
            }}
          />
        )}

        {/* LAYER 4 (Z = 24px): 3D Pop-Out Circular Feathered Avatar */}
        <div
          className="absolute overflow-hidden pointer-events-none rounded-full"
          style={{
            left: '35%',
            top: '9.5%',
            width: '52%',
            aspectRatio: '1',
            transform: 'translateZ(24px)',
            WebkitMaskImage:
              'radial-gradient(circle at 50% 50%, #000 36%, rgba(0,0,0,0.85) 52%, rgba(0,0,0,0.25) 66%, transparent 74%)',
            maskImage:
              'radial-gradient(circle at 50% 50%, #000 36%, rgba(0,0,0,0.85) 52%, rgba(0,0,0,0.25) 66%, transparent 74%)',
          }}
        >
          <img
            src={avatarUrl}
            alt={name}
            crossOrigin="anonymous"
            className="w-full h-full object-cover rounded-full"
            style={{ objectPosition: 'center 20%' }}
          />
        </div>

        {/* LAYER 6 (Z = 36px): Progressive Top Crown Crest */}
        <div
          className="absolute left-1/2 flex flex-col items-center pointer-events-none"
          style={{
            top: isMythic ? '1.6%' : '3.4%',
            transform: 'translateX(-50%) translateZ(36px)',
          }}
        >
          <svg
            viewBox="0 0 110 42"
            className="overflow-visible"
            style={{ width: isMythic ? '19cqw' : '14cqw', height: 'auto' }}
          >
            {isMythic && (
              <g>
                {/* Floating Diamond Pinnacle & Crown Wings */}
                <polygon
                  points="55,-8 62,2 55,11 48,2"
                  fill={theme.neonRim}
                  stroke={theme.bevelLight}
                  strokeWidth="1.5"
                />
                <path
                  d="M 18 22 L 4 12 L 22 30 Z"
                  fill={theme.bevelLight}
                  opacity="0.9"
                />
                <path
                  d="M 92 22 L 106 12 L 88 30 Z"
                  fill={theme.bevelLight}
                  opacity="0.9"
                />
              </g>
            )}
            <g fill={theme.bevelLight}>
              {/* Center Star (All tiers) */}
              <polygon points="55,4 58,12 66,12 59.5,17 62,25 55,20 48,25 50.5,17 44,12 52,12" />
              {/* Side Stars (Silver 65+ and above) */}
              {showCircuitLines && (
                <>
                  <polygon
                    points="33,10 35,16 41,16 36,19.5 38,25.5 33,22 28,25.5 30,19.5 25,16 31,16"
                    opacity="0.9"
                  />
                  <polygon
                    points="77,10 79,16 85,16 80,19.5 82,25.5 77,22 72,25.5 74,19.5 69,16 75,16"
                    opacity="0.9"
                  />
                </>
              )}
              {/* Crown Wing Brow (90+ OVR) */}
              {showRoyalCrown && (
                <path
                  d="M 22 30 Q 55 21 88 30"
                  fill="none"
                  stroke={theme.neonRim}
                  strokeWidth="2"
                />
              )}
            </g>
          </svg>
        </div>

        {/* LAYER 6 (Z = 34px): Left-Side Floating Attribute Stack */}
        <div
          className="absolute font-extrabold pointer-events-none"
          style={{
            left: '14.5%',
            top: '9%',
            fontSize: '18.5cqw',
            lineHeight: '0.84',
            color: theme.textColor,
            letterSpacing: '-0.03em',
            transform: 'translateZ(34px)',
            textShadow: `0 0.6cqw 1.8cqw rgba(0,0,0,0.95), 0 0 3cqw ${theme.glow}`,
          }}
        >
          {ovr}
        </div>

        <div
          className="absolute font-bold uppercase tracking-wider pointer-events-none"
          style={{
            left: '15.2%',
            top: '19.5%',
            fontSize: '7.4cqw',
            lineHeight: '1',
            color: theme.accentColor,
            transform: 'translateZ(32px)',
            textShadow: '0 0.4cqw 1cqw rgba(0,0,0,0.95)',
          }}
        >
          {position}
        </div>

        <div
          className="absolute pointer-events-none"
          style={{
            left: '15.5%',
            top: '25.5%',
            width: '10%',
            height: '0.3cqw',
            backgroundColor: theme.dividerColor,
            transform: 'translateZ(26px)',
          }}
        />

        <div
          className="absolute overflow-hidden rounded-[3px] pointer-events-none"
          style={{
            left: '15.2%',
            top: '27.2%',
            width: '11%',
            height: '4.6%',
            transform: 'translateZ(30px)',
            border: '1px solid rgba(255,255,255,0.28)',
          }}
        >
          <img src={flagUrl} alt="Country" className="w-full h-full object-cover" />
        </div>

        <div
          className="absolute pointer-events-none"
          style={{
            left: '15.5%',
            top: '33.2%',
            width: '10%',
            height: '0.3cqw',
            backgroundColor: theme.dividerColor,
            transform: 'translateZ(26px)',
          }}
        />

        <div
          className="absolute flex items-center justify-center font-black rounded-[4px] pointer-events-none"
          style={{
            left: '15.2%',
            top: '34.8%',
            width: '11%',
            height: '5.5%',
            backgroundColor: langBadgeStyle.bg,
            color: langBadgeStyle.fg,
            fontSize: '4.8cqw',
            transform: 'translateZ(32px)',
          }}
        >
          {language}
        </div>

        {/* LAYER 5 (Z = 30px): Sculpted Metallic Nameplate Ribbon */}
        <div
          className="absolute left-1/2 flex items-center justify-center pointer-events-none"
          style={{
            top: '53.8%',
            width: '84%',
            height: '8.2%',
            transform: 'translateX(-50%) translateZ(30px)',
            background: theme.nameplateBg,
            borderTop: `1px solid ${theme.dividerColor}`,
            borderBottom: `1px solid ${theme.dividerColor}`,
          }}
        >
          {showHoloLines && (
            <>
              <span
                className="font-mono-code font-bold pl-2"
                style={{ fontSize: '4.5cqw', color: theme.neonRim, opacity: 0.85 }}
              >
                »
              </span>
            </>
          )}
          <div
            className="text-center uppercase tracking-wider font-extrabold px-2 flex-1"
            style={{
              fontSize: name.length > 13 ? '7.2cqw' : '9.2cqw',
              lineHeight: '1',
              color: theme.textColor,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              textShadow: `0 0.5cqw 1.4cqw rgba(0,0,0,0.95), 0 0 2cqw ${theme.glow}`,
            }}
          >
            {name}
          </div>
          {showHoloLines && (
            <span
              className="font-mono-code font-bold pr-2"
              style={{ fontSize: '4.5cqw', color: theme.neonRim, opacity: 0.85 }}
            >
              «
            </span>
          )}
        </div>

        {/* LAYER 5 (Z = 24px): Central Vertical Divider Between Stats */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: '50%',
            top: '65.2%',
            width: '0.35cqw',
            height: '22.5%',
            background: `linear-gradient(180deg, transparent 0%, ${theme.dividerColor} 20%, ${theme.dividerColor} 80%, transparent 100%)`,
            transform: 'translateX(-50%) translateZ(24px)',
          }}
        />

        {/* LAYER 5 (Z = 28px): STATS GRID */}
        {leftStats.map((stat, idx) => {
          const topPct = 66.2 + idx * 7.2;
          const isElite = stat.value >= 90;
          return (
            <div
              key={stat.label}
              className="absolute flex items-baseline justify-end font-bold pointer-events-none"
              style={{
                left: '14%',
                top: `${topPct}%`,
                width: '32.5%',
                color: isElite ? theme.accentColor : theme.textColor,
                transform: 'translateZ(28px)',
                textShadow: isElite
                  ? `0 0.4cqw 1.2cqw rgba(0,0,0,0.95), 0 0 2cqw ${theme.glow}`
                  : '0 0.4cqw 1cqw rgba(0,0,0,0.95)',
              }}
            >
              <span style={{ fontSize: '9cqw', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
                {stat.value}
              </span>
              <span
                className="font-semibold"
                style={{
                  fontSize: '6.8cqw',
                  marginLeft: '1.8cqw',
                  color: theme.mutedText,
                }}
              >
                {stat.label}
              </span>
            </div>
          );
        })}

        {rightStats.map((stat, idx) => {
          const topPct = 66.2 + idx * 7.2;
          const isElite = stat.value >= 90;
          return (
            <div
              key={stat.label}
              className="absolute flex items-baseline justify-start font-bold pointer-events-none"
              style={{
                left: '53.5%',
                top: `${topPct}%`,
                width: '32.5%',
                color: isElite ? theme.accentColor : theme.textColor,
                transform: 'translateZ(28px)',
                textShadow: isElite
                  ? `0 0.4cqw 1.2cqw rgba(0,0,0,0.95), 0 0 2cqw ${theme.glow}`
                  : '0 0.4cqw 1cqw rgba(0,0,0,0.95)',
              }}
            >
              <span style={{ fontSize: '9cqw', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
                {stat.value}
              </span>
              <span
                className="font-semibold"
                style={{
                  fontSize: '6.8cqw',
                  marginLeft: '1.8cqw',
                  color: theme.mutedText,
                }}
              >
                {stat.label}
              </span>
            </div>
          );
        })}

        {/* Bottom Progressive Edition Tag */}
        <div
          className="absolute left-1/2 flex items-center justify-center gap-1.5 pointer-events-none"
          style={{
            top: '89.6%',
            transform: 'translateX(-50%) translateZ(26px)',
          }}
        >
          <span
            className="inline-block rounded-full"
            style={{
              width: '1.2cqw',
              height: '1.2cqw',
              backgroundColor: theme.neonRim,
            }}
          />
          <span
            className="font-mono-code font-bold tracking-[0.25em] uppercase"
            style={{
              fontSize: '3.1cqw',
              color: theme.mutedText,
            }}
          >
            {editionLabel}
          </span>
          <span
            className="inline-block rounded-full"
            style={{
              width: '1.2cqw',
              height: '1.2cqw',
              backgroundColor: theme.neonRim,
            }}
          />
        </div>
      </div>
    </div>
  );
};