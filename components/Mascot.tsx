import React from 'react';

interface MascotProps {
  size?: number;
  className?: string;
  animate?: boolean;
}

export function Mascot({ size = 96, className = '', animate = true }: MascotProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${
        animate ? 'animate-float' : ''
      } ${className}`}
      style={{ width: size, height: size }}
      aria-label="Octo-Cricketer Mascot"
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_10px_25px_rgba(57,211,83,0.35)]"
      >
        <defs>
          {/* Gradients */}
          <radialGradient id="bodyGrad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#2e3846" />
            <stop offset="100%" stopColor="#11161d" />
          </radialGradient>
          <linearGradient id="helmetGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="50%" stopColor="#172554" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="batWood" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="35%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#ca8a04" />
          </linearGradient>
          <linearGradient id="batGrip" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
          <linearGradient id="padGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="50%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
          <radialGradient id="ballGrad" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="70%" stopColor="#b91c1c" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </radialGradient>
        </defs>

        {/* Tentacles in background */}
        <path
          d="M60 135 C35 140 25 160 40 178 C52 190 70 180 65 162"
          stroke="#242c37"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M140 135 C165 140 178 160 162 178 C148 192 130 180 135 162"
          stroke="#242c37"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Cricket Bat behind right arm */}
        <g transform="rotate(32 145 105)">
          {/* Bat Handle */}
          <rect x="141" y="28" width="8" height="38" rx="4" fill="url(#batGrip)" />
          <path d="M142 34 H148 M142 42 H148 M142 50 H148" stroke="#166534" strokeWidth="1.5" />
          {/* Bat Blade */}
          <path
            d="M137 66 C137 63 153 63 153 66 L154 136 C154 140 136 140 136 136 Z"
            fill="url(#batWood)"
            stroke="#a16207"
            strokeWidth="1.5"
          />
          {/* Bat sticker */}
          <rect x="140" y="76" width="10" height="24" rx="2" fill="#39d353" />
          <text x="145" y="92" fontSize="7" fontWeight="bold" fill="#010409" textAnchor="middle">
            GIT
          </text>
        </g>

        {/* Octocat Head / Body */}
        <circle cx="100" cy="100" r="48" fill="url(#bodyGrad)" stroke="#39d353" strokeWidth="2" />

        {/* Cat ears */}
        <path d="M68 62 L82 78 L60 84 Z" fill="#1e2530" stroke="#39d353" strokeWidth="1.5" />
        <path d="M132 62 L118 78 L140 84 Z" fill="#1e2530" stroke="#39d353" strokeWidth="1.5" />

        {/* Cricket Helmet Dome */}
        <path
          d="M58 84 C58 56 75 42 100 42 C125 42 142 56 142 84 C142 90 58 90 58 84 Z"
          fill="url(#helmetGrad)"
        />
        {/* Helmet Peak */}
        <path d="M52 82 C80 84 120 84 148 82 C150 85 146 89 138 90 C114 92 86 92 62 90 Z" fill="#334155" />
        {/* Helmet Vent & Button */}
        <circle cx="100" cy="44" r="4" fill="#64748b" />
        {/* Helmet Ear Guard */}
        <rect x="56" y="80" width="8" height="22" rx="4" fill="#0f172a" />
        <rect x="136" y="80" width="8" height="22" rx="4" fill="#0f172a" />
        {/* Helmet Face Grill */}
        <path
          d="M62 90 C75 110 125 110 138 90 M64 96 C78 116 122 116 136 96 M68 104 C82 120 118 120 132 104"
          stroke="#94a3b8"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Friendly Octo Eyes */}
        <ellipse cx="84" cy="94" rx="5.5" ry="7" fill="#ffffff" />
        <circle cx="85" cy="94" r="3.5" fill="#0f172a" />
        <circle cx="87" cy="92" r="1.5" fill="#ffffff" />

        <ellipse cx="116" cy="94" rx="5.5" ry="7" fill="#ffffff" />
        <circle cx="117" cy="94" r="3.5" fill="#0f172a" />
        <circle cx="119" cy="92" r="1.5" fill="#ffffff" />

        {/* Cheek Blush */}
        <ellipse cx="76" cy="104" rx="4" ry="2" fill="#f43f5e" opacity="0.5" />
        <ellipse cx="124" cy="104" rx="4" ry="2" fill="#f43f5e" opacity="0.5" />

        {/* Batting Pads (Left & Right legs) */}
        <g transform="translate(68, 136)">
          <rect x="0" y="0" width="26" height="42" rx="6" fill="url(#padGrad)" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Pad vertical ribs */}
          <line x1="8" y1="5" x2="8" y2="38" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="13" y1="5" x2="13" y2="38" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="18" y1="5" x2="18" y2="38" stroke="#cbd5e1" strokeWidth="1.5" />
          {/* Knee roll */}
          <rect x="2" y="8" width="22" height="6" rx="2" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
        </g>
        <g transform="translate(106, 136)">
          <rect x="0" y="0" width="26" height="42" rx="6" fill="url(#padGrad)" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="8" y1="5" x2="8" y2="38" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="13" y1="5" x2="13" y2="38" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="18" y1="5" x2="18" y2="38" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="2" y="8" width="22" height="6" rx="2" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
        </g>

        {/* Front batting glove holding the bat */}
        <ellipse cx="134" cy="116" rx="10" ry="8" fill="#f8fafc" stroke="#39d353" strokeWidth="2" />
        <path d="M128 116 H140 M128 113 H138 M130 119 H138" stroke="#94a3b8" strokeWidth="1" />

        {/* Red Cricket Ball */}
        <g transform="translate(26, 148)">
          <circle cx="12" cy="12" r="10" fill="url(#ballGrad)" />
          {/* White seam */}
          <path
            d="M4 14 C9 6 15 6 20 14"
            stroke="#ffffff"
            strokeWidth="1.2"
            strokeDasharray="2 1"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
}
