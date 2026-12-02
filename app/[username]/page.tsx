import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchGitHubProfile } from '@/lib/github';
import { GitCricLogo } from '@/components/GitCricLogo';
import { PlayerCardDisplay } from '@/components/PlayerCardDisplay';
import { CareerStats } from '@/components/CareerStats';
import { ShareButtons } from '@/components/ShareButtons';
import { StarButton } from '@/components/StarButton';
import { LegendConfetti } from '@/components/LegendConfetti';

// In-line icons
function IconArrowLeft({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

function IconSparkles({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  );
}

function IconStar({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

interface Props {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const profile = await fetchGitHubProfile(username);

  if (!profile) {
    return {
      title: 'Player Not Found · GitCric',
      description: `Could not scout profile for ${username}.`,
    };
  }

  const name = profile.user.name || profile.user.login;
  const title = `${name} — ${profile.stats.ovr} ${profile.tier.toUpperCase()} · GitCric`;
  const description = `${name} (${profile.positionLabel}) drafted on GitCric with a ${profile.stats.ovr}/99 rating.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: `/${profile.user.login}/opengraph-image`, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`/${profile.user.login}/opengraph-image`],
    },
  };
}

export default async function PlayerPage({ params }: Props) {
  const { username } = await params;
  const profile = await fetchGitHubProfile(username);

  if (!profile) {
    notFound();
  }

  const { user, stats, tier, tierConfig, position, positionLabel, archetype, attributes } = profile;

  return (
    <main className="relative flex flex-col justify-between min-h-screen lg:h-screen lg:max-h-screen lg:overflow-hidden text-[#e6edf3] select-none">
      <LegendConfetti active={tier === 'Legend'} />

      {/* Stadium Ambient Floodlights */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[300px] bg-[#39d353]/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[500px] h-[300px] bg-[#d4af37]/10 blur-[130px] rounded-full pointer-events-none" />

      {/* TOP COMPACT BROADCAST HEADER BAR (54px) */}
      <header className="h-14 flex items-center justify-between px-6 border-b border-white/[0.08] bg-[#0b0f19]/80 backdrop-blur-md z-20 shrink-0">
        {/* Left: Back to Home + Logo */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-1.5 font-display text-sm tracking-wider text-[#9198a1] hover:text-[#39d353] transition-colors group"
          >
            <IconArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>SCOUT ARENA</span>
          </Link>
          <div className="h-4 w-px bg-white/10 hidden sm:block" />
          <GitCricLogo crestSize={32} className="hidden sm:inline-flex" />
        </div>

        {/* Center: GitHub Profile Link */}
        <a
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#39d353]/40 text-xs font-mono-code transition-all group"
        >
          <svg className="w-3.5 h-3.5 text-[#e6edf3] group-hover:text-[#39d353] transition-colors" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
          </svg>
          <span className="text-white font-medium group-hover:text-[#39d353] transition-colors">
            github.com/{user.login}
          </span>
          <span className="text-white/30">|</span>
          <span className="text-[#fde047] font-bold">[{position} · {stats.ovr} OVR]</span>
          <span className="text-[#9198a1] group-hover:text-white transition-colors">↗</span>
        </a>

        {/* Right: Star Button + Quick Scout Link */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="px-3 py-1 rounded-lg bg-[#39d353]/15 hover:bg-[#39d353]/25 border border-[#39d353]/30 text-[#39d353] text-xs font-mono-code transition-all"
          >
            + Scout New
          </Link>
          <StarButton />
        </div>
      </header>

      {/* MAIN SINGLE-SCREEN ARENA GRID (NO SCROLL) */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 px-6 py-2 items-center z-10 min-h-0">

        {/* ================= LEFT COLUMN: SCOUT PROFILE & CRICKET BIO (3 cols) ================= */}
        <div className="lg:col-span-3 flex flex-col gap-3 justify-center h-full max-h-[82vh]">

          {/* OFFICIAL TIER & SCOUT VERDICT CARD */}
          <div
            className="p-3.5 rounded-2xl bg-gradient-to-br from-[#161b22]/90 to-[#0d1117]/90 border relative overflow-hidden"
            style={{
              borderColor: `${tierConfig.frameColor}55`,
              boxShadow: `0 4px 24px ${tierConfig.glowColor}25`,
            }}
          >
            <div
              className="absolute top-0 right-0 px-2.5 py-0.5 border-b border-l font-mono-code text-[10px] font-bold uppercase rounded-bl-lg"
              style={{
                backgroundColor: `${tierConfig.frameColor}22`,
                borderColor: `${tierConfig.frameColor}55`,
                color: tierConfig.frameColor,
              }}
            >
              {tier.toUpperCase()} EDITION
            </div>
            <div className="text-[11px] font-mono-code text-[#9198a1] tracking-wider uppercase">
              PLAYER CLASSIFICATION
            </div>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="font-display text-3xl font-extrabold tracking-tight text-white">
                {stats.ovr} <span className="text-base text-white/45 font-normal">OVR</span>
              </span>
              <span
                className="text-xs font-mono-code font-bold uppercase"
                style={{ color: tierConfig.frameColor }}
              >
                · {positionLabel}
              </span>
            </div>
            <p className="text-[11px] text-[#b1bac4] line-clamp-2 mt-1 leading-snug">
              {archetype.description}
            </p>
          </div>

          {/* CRICKET BIOMETRICS HUD */}
          <div className="p-3.5 rounded-2xl bg-[#0d1117]/85 border border-white/10 flex flex-col gap-2.5">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
              <span className="font-display text-xs text-[#9198a1] tracking-wider uppercase">ARCHETYPE</span>
              <span className="font-mono-code text-xs font-bold text-[#e6edf3] flex items-center gap-1">
                <IconSparkles className="w-3 h-3 text-[#39d353]" />
                {archetype.name}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-[#9198a1]">Batting Hand</span>
              <span className="font-mono-code font-semibold text-white">{attributes.battingHand}</span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-[#9198a1]">Bowling Style</span>
              <span className="font-mono-code font-semibold text-[#39d353]">{attributes.bowlingStyle}</span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-[#9198a1]">Temperament</span>
              <span className="font-mono-code font-semibold text-[#fde047]">{attributes.temperament.split(' ')[0]}</span>
            </div>

            <div className="flex items-center justify-between text-xs pt-1 border-t border-white/[0.06]">
              <span className="text-[#9198a1]">Current Form</span>
              <div className="flex items-center gap-1 text-[#eab308]">
                {[...Array(5)].map((_, i) => (
                  <IconStar
                    key={i}
                    className={`w-3 h-3 ${i < attributes.form ? 'text-[#eab308]' : 'text-white/20'}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* PLAYSTYLES PILL CHIPS */}
          <div className="p-3 rounded-2xl bg-[#0d1117]/70 border border-white/10 flex flex-col gap-2">
            <span className="text-[10px] font-mono-code tracking-wider text-[#9198a1] uppercase">SPECIALIST PLAYSTYLES</span>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-xs font-mono-code text-[#e6edf3]">
                🏏 {positionLabel}
              </span>
              {stats.bat >= 80 && (
                <span className="px-2.5 py-1 rounded-lg bg-[#39d353]/15 border border-[#39d353]/30 text-xs font-mono-code text-[#39d353]">
                  ⚡ Boundary Hitter
                </span>
              )}
              {stats.exp >= 85 && (
                <span className="px-2.5 py-1 rounded-lg bg-[#eab308]/15 border border-[#eab308]/30 text-xs font-mono-code text-[#eab308]">
                  🛡️ The Wall (Veteran)
                </span>
              )}
              {stats.fit >= 80 && (
                <span className="px-2.5 py-1 rounded-lg bg-[#38bdf8]/15 border border-[#38bdf8]/30 text-xs font-mono-code text-[#38bdf8]">
                  🏃 Ironman Stamina
                </span>
              )}
            </div>
          </div>

        </div>

        {/* ================= CENTER COLUMN: THE HERO CARD & QUICK ACTIONS (6 cols) ================= */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center h-full max-h-[84vh] gap-3">
          {/* Spotlight background glow */}
          <div
            className="absolute w-[440px] h-[440px] rounded-full blur-[140px] pointer-events-none opacity-35"
            style={{ background: tierConfig.glowColor }}
          />

          {/* The High-Resolution 3D Tilt Card */}
          <div className="w-full max-w-[310px] sm:max-w-[340px] z-10 transition-transform duration-200">
            <PlayerCardDisplay cardData={profile} />
          </div>

          {/* Compact Quick Actions Dock */}
          <div className="z-10 w-full max-w-[420px]">
            <ShareButtons cardData={profile} cardElementId="cricket-card" />
          </div>
        </div>

        {/* ================= RIGHT COLUMN: SCOUTING METRICS CAREER SCOREBOARD (3 cols) ================= */}
        <div className="lg:col-span-3 flex flex-col justify-center h-full lg:max-h-[84vh]">
          <CareerStats cardData={profile} />
        </div>

      </div>
    </main>
  );
}
