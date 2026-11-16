import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchGitHubProfile } from '@/lib/github';
import { Mascot } from '@/components/Mascot';
import { PlayerCardDisplay } from '@/components/PlayerCardDisplay';
import { StatsPanel } from '@/components/StatsPanel';
import { CareerStats } from '@/components/CareerStats';
import { ShareButtons } from '@/components/ShareButtons';
import { StarButton } from '@/components/StarButton';

// Inline vector icons to avoid Next.js RSC vendor-chunk ENOENT issues
function IconArrowLeft({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

function IconExternalLink({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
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
  const description = `${name} (${profile.positionLabel}) scouted on GitCric with a ${profile.stats.ovr}/99 rating. ${profile.scoutingReport}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: `/${profile.user.login}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${name} Cricket Card`,
        },
      ],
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

  const { user, stats, tier, tierConfig, position, positionLabel, archetype, scoutingReport } = profile;

  return (
    <main className="relative flex flex-col min-h-screen px-4 sm:px-8 lg:px-16 py-6 pb-20 overflow-x-hidden">
      {/* TOP NAVIGATION BAR */}
      <header className="w-full flex items-center justify-between z-20 pb-6 border-b border-white/[0.06]">
        {/* Back Link */}
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-lg tracking-wider text-[#9198a1] hover:text-[#39d353] transition-colors cursor-pointer group"
        >
          <IconArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>GET PICKED</span>
        </Link>

        {/* Center Mascot & Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <Mascot size={40} animate={false} />
          <span className="font-display text-2xl tracking-wider text-white hidden sm:inline">
            GIT<span className="text-[#39d353]">CRIC</span>
          </span>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-xs font-mono-code text-[#9198a1] hover:text-[#39d353] transition-colors hidden md:inline"
          >
            scout another
          </Link>
          <StarButton initialStars={1840} />
        </div>
      </header>

      {/* HEADER SECTION (PLAYER BANNER) */}
      <section className="relative w-full max-w-6xl mx-auto pt-8 pb-10 flex flex-col items-center text-center z-10">
        {/* Spotlight radial gradient above card */}
        <div
          className="absolute -top-12 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full blur-[120px] pointer-events-none opacity-40"
          style={{ background: tierConfig.glowColor }}
        />

        {/* Badges row: OVR Rating box + Position badge + Archetype */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
          {/* OVR Box */}
          <div
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl border backdrop-blur-md shadow-md"
            style={{
              backgroundColor: tierConfig.badgeBg,
              borderColor: tierConfig.frameColor,
            }}
          >
            <span
              className="font-card font-extrabold text-2xl leading-none"
              style={{ color: tierConfig.frameColor }}
            >
              {stats.ovr}
            </span>
            <span className="font-display text-sm uppercase tracking-wider text-white">
              {tier}
            </span>
          </div>

          {/* Position Badge */}
          <div className="px-3 py-1.5 rounded-xl bg-[#39d353]/15 border border-[#39d353]/40 text-[#39d353] font-display text-sm tracking-wider uppercase">
            {position} · {positionLabel}
          </div>

          {/* Archetype Badge */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-mono-code text-[#e6edf3]">
            <IconSparkles className="w-3.5 h-3.5 text-[#e3b341]" />
            <span>{archetype.name}</span>
          </div>
        </div>

        {/* Giant Shimmer Player Name */}
        <h1
          className="font-display font-extrabold uppercase tracking-tight text-white animate-shimmer select-none"
          style={{ fontSize: 'clamp(40px, 6vw, 76px)', lineHeight: 1 }}
        >
          {user.name || user.login}
        </h1>

        {/* GitHub handle link */}
        <a
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 mt-2 text-sm font-mono-code text-[#8b949e] hover:text-[#58a6ff] transition-colors"
        >
          <span>@{user.login}</span>
          <IconExternalLink className="w-3.5 h-3.5" />
        </a>

        {/* Scouting Report One-Liner */}
        <p className="mt-3 text-sm sm:text-base text-[#9198a1] max-w-xl font-normal leading-relaxed italic">
          &ldquo;{scoutingReport}&rdquo;
        </p>
      </section>

      {/* 3-COLUMN CONTENT GRID */}
      <section className="relative w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start z-10">
        
        {/* LEFT COLUMN: ATTRIBUTES & PLAYSTYLES (col-span-3 on lg) */}
        <div className="lg:col-span-3 order-2 lg:order-1 flex flex-col gap-6">
          <StatsPanel cardData={profile} />
        </div>

        {/* CENTER COLUMN: THE MAIN CARD WITH SHAPE SELECTOR (col-span-6 on lg) */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center justify-center animate-walkout">
          <PlayerCardDisplay cardData={profile} />
        </div>

        {/* RIGHT COLUMN: CAREER STATS & TOP REPOS (col-span-3 on lg) */}
        <div className="lg:col-span-3 order-3 flex flex-col gap-6">
          <CareerStats cardData={profile} />
        </div>

      </section>

      {/* BOTTOM SHARE & DOWNLOAD SECTION */}
      <section className="w-full max-w-4xl mx-auto mt-14 pt-8 border-t border-white/[0.08] flex flex-col items-center gap-6 z-10">
        <ShareButtons cardData={profile} cardElementId="cricket-card" />

        <div className="flex items-center gap-4 text-xs font-mono-code text-[#656d76]">
          <Link href="/" className="hover:text-[#39d353] transition-colors underline underline-offset-4">
            ← Scout Another Profile
          </Link>
          <span>·</span>
          <span>Ratings calculated from live GitHub data</span>
        </div>
      </section>
    </main>
  );
}
