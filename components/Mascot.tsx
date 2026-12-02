'use client';

import React, { useId } from 'react';

interface MascotProps {
  size?: number;
  className?: string;
  animate?: boolean;
}

export function Mascot({ size = 96, className = '', animate = true }: MascotProps) {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${
        animate ? 'animate-float' : ''
      } ${className}`}
      style={{ width: size, height: size }}
      aria-label="GitCric Championship Crest"
    >
      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-[0_0_22px_rgba(57,211,83,0.48)]"
      >
        <defs>
          <linearGradient id={`shieldBg-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#16294a" />
            <stop offset="48%" stopColor="#091326" />
            <stop offset="100%" stopColor="#030712" />
          </linearGradient>

          <linearGradient id={`armorRim-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="30%" stopColor="#39d353" />
            <stop offset="65%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>

          <linearGradient id={`wingL-${uid}`} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="55%" stopColor="#39d353" />
            <stop offset="100%" stopColor="#052e16" />
          </linearGradient>

          <linearGradient id={`wingR-${uid}`} x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="55%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          <linearGradient id={`batWood-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          <radialGradient id={`ballCore-${uid}`} cx="34%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#ff6b6b" />
            <stop offset="45%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#450a0a" />
          </radialGradient>

          <linearGradient id={`fireTrail-${uid}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#39d353" stopOpacity="0" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#fde047" stopOpacity="0.95" />
          </linearGradient>

          <radialGradient id={`coreAura-${uid}`} cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#39d353" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#030712" stopOpacity="0" />
          </radialGradient>

          <clipPath id={`crestClip-${uid}`}>
            <path d="M 120 26 L 178 48 L 190 106 L 172 164 L 120 212 L 68 164 L 50 106 L 62 48 Z" />
          </clipPath>
        </defs>

        {/* Crossed Cyber Cricket Bats Behind Crest */}
        <g opacity="0.95">
          {/* Left-to-Right Bat */}
          <g transform="rotate(-42 120 120)">
            <rect x="115.5" y="12" width="9" height="44" rx="4" fill="#39d353" stroke="#052e16" strokeWidth="2" />
            <path d="M 109 56 L 131 56 L 132 140 C 132 146 108 146 108 140 Z" fill={`url(#batWood-${uid})`} stroke="#78350f" strokeWidth="2.2" />
          </g>
          {/* Right-to-Left Bat */}
          <g transform="rotate(42 120 120)">
            <rect x="115.5" y="12" width="9" height="44" rx="4" fill="#38bdf8" stroke="#082f49" strokeWidth="2" />
            <path d="M 109 56 L 131 56 L 132 140 C 132 146 108 146 108 140 Z" fill={`url(#batWood-${uid})`} stroke="#78350f" strokeWidth="2.2" />
          </g>
        </g>

        {/* Fierce Twin Swept Armor Wing Blades */}
        <path
          d="M 52 72 L 4 50 L 24 80 L 2 88 L 30 108 L 12 124 L 52 128 Z"
          fill={`url(#wingL-${uid})`}
          stroke="#7dd3fc"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M 188 72 L 236 50 L 216 80 L 238 88 L 210 108 L 228 124 L 188 128 Z"
          fill={`url(#wingR-${uid})`}
          stroke="#fde047"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* 3D Extruded Dark Armor Slab Back */}
        <path
          d="M 120 30 L 182 52 L 194 108 L 175 168 L 120 218 L 65 168 L 46 108 L 58 52 Z"
          fill="#06281e"
          stroke="#14532d"
          strokeWidth="2"
        />

        {/* Main Armored Shield Crest */}
        <path
          d="M 120 26 L 178 48 L 190 106 L 172 164 L 120 212 L 68 164 L 50 106 L 62 48 Z"
          fill={`url(#shieldBg-${uid})`}
          stroke={`url(#armorRim-${uid})`}
          strokeWidth="5.5"
          strokeLinejoin="round"
        />

        {/* Clipped Inner Energy & Speed Lines */}
        <g clipPath={`url(#crestClip-${uid})`}>
          <rect x="0" y="0" width="240" height="240" fill={`url(#coreAura-${uid})`} />
          <polygon points="35,20 165,20 90,210 20,210" fill="#ffffff" opacity="0.07" />
          {/* Supersonic Ball Energy Comet Trail */}
          <path
            d="M 40 168 L 146 84 L 166 108 L 52 184 Z"
            fill={`url(#fireTrail-${uid})`}
            opacity="0.72"
          />
        </g>

        {/* Inner Cyber Neon Frame */}
        <path
          d="M 120 36 L 169 55 L 179 106 L 163 157 L 120 198 L 77 157 L 61 106 L 71 55 Z"
          fill="none"
          stroke="#38bdf8"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Glowing Git-Branch Cricket Stumps */}
        <g strokeLinecap="round">
          <path d="M 120 168 C 102 168 92 154 92 134 L 92 74" stroke="#39d353" strokeWidth="7.5" />
          <path d="M 120 168 C 138 168 148 154 148 134 L 148 74" stroke="#38bdf8" strokeWidth="7.5" />
          <line x1="120" y1="174" x2="120" y2="68" stroke="#ffffff" strokeWidth="8.5" />
          {/* Neon Bails */}
          <line x1="87" y1="68" x2="114" y2="62" stroke="#fde047" strokeWidth="5.5" />
          <line x1="126" y1="62" x2="153" y2="68" stroke="#fde047" strokeWidth="5.5" />
        </g>

        {/* Git Commit Merge Nodes */}
        <circle cx="120" cy="168" r="8.5" fill="#091326" stroke="#39d353" strokeWidth="3.5" />
        <circle cx="120" cy="168" r="3.2" fill="#fde047" />
        <circle cx="92" cy="96" r="5.5" fill="#091326" stroke="#39d353" strokeWidth="2.8" />
        <circle cx="148" cy="96" r="5.5" fill="#091326" stroke="#38bdf8" strokeWidth="2.8" />

        {/* Supersonic Red Leather Cricket Ball in Foreground */}
        <g transform="translate(148, 92)">
          <circle cx="0" cy="0" r="24" fill={`url(#ballCore-${uid})`} stroke="#fde047" strokeWidth="2.5" />
          <path d="M -16 -12 C -4 0 4 8 16 14" stroke="#ffffff" strokeWidth="2.4" strokeDasharray="4 2.5" fill="none" />
          <path d="M -18 -5 C -6 6 2 14 13 19" stroke="#ffffff" strokeWidth="2" strokeDasharray="4 2.5" fill="none" />
          <ellipse cx="-8" cy="-9" rx="6" ry="3.5" transform="rotate(-30 -8 -9)" fill="#ffffff" opacity="0.45" />
        </g>

        {/* Top 3-Spike Royal Crown Pinnacle */}
        <polygon
          points="120,4 129,18 120,30 111,18"
          fill="#fde047"
          stroke="#ffffff"
          strokeWidth="1.8"
        />
        <polygon points="94,16 102,22 98,32 88,24" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.2" />
        <polygon points="146,16 152,24 142,32 138,22" fill="#39d353" stroke="#ffffff" strokeWidth="1.2" />
      </svg>
    </div>
  );
}
