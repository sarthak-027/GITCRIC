'use client';

import React, { useState } from 'react';
import { GitCricLogo } from '@/components/GitCricLogo';
import { SearchForm } from '@/components/SearchForm';
import { CardFan } from '@/components/CardFan';
import { StarButton } from '@/components/StarButton';
import { HelpCircle, X, Sparkles } from '@/components/Icons';

export default function HomePage() {
  const [showHowItWorks, setShowHowItWorks] = useState(false);

  return (
    <main className="relative flex flex-col min-h-screen justify-between px-6 sm:px-12 lg:px-20 py-6 overflow-hidden">
      {/* TOP HEADER BAR */}
      <header className="w-full flex items-center justify-between z-20">
        <GitCricLogo crestSize={44} />

        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowHowItWorks(true)}
            className="text-xs font-mono-code text-[#9198a1] hover:text-[#39d353] transition-colors cursor-pointer hidden sm:flex items-center gap-1.5"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>how it works</span>
          </button>
          <StarButton />
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="flex-1 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-6 my-auto py-4 z-10">
        {/* LEFT COLUMN: HERO TEXT & SEARCH */}
        <div className="flex flex-col items-start max-w-[520px] text-left">
          {/* Tournament Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#161b22]/90 border border-[#39d353]/35 mb-6 shadow-[0_0_20px_rgba(57,211,83,0.16)]">
            <span className="font-mono-code text-[11px] font-bold tracking-wider text-[#e6edf3]">
              GITHUB
            </span>
            <span className="text-[#39d353] font-bold text-xs">×</span>
            <span className="font-display text-sm tracking-wider text-[#39d353]">
              CRICKET TRADING CARDS
            </span>
          </div>

          {/* Giant Heading */}
          <h1
            className="font-display font-extrabold uppercase leading-[0.9] text-white tracking-tight mb-4"
            style={{ fontSize: 'clamp(52px, 8vw, 104px)' }}
          >
            GET PICKED<span className="text-[#39d353]">.</span>
          </h1>

          {/* Subheading */}
          <p className="text-[#b1bac4] text-base sm:text-lg leading-relaxed max-w-[440px] mb-8 font-normal">
            Your GitHub stats, scouted and crafted into an authentic Cricket Trading Card rated out of 99.
          </p>

          {/* Search Form */}
          <SearchForm className="mb-4" />

          <button
            onClick={() => setShowHowItWorks(true)}
            className="text-xs font-mono-code text-[#9198a1] hover:text-[#39d353] transition-colors underline underline-offset-4 cursor-pointer sm:hidden mt-2"
          >
            how it works
          </button>
        </div>

        {/* RIGHT COLUMN: VERTICAL 3D SHOWCASE CARDS */}
        <div className="w-full lg:flex-1 flex items-center justify-center lg:mt-4">
          <CardFan />
        </div>
      </section>

      {/* SLEEK GLASSMORPHIC FOOTER */}
      <footer className="w-full flex items-center justify-center py-3 z-20 mt-4">
        <div className="relative inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#0b1222]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)] hover:border-[#39d353]/35 transition-all">
          <span className="w-2 h-2 rounded-full bg-[#39d353] shadow-[0_0_8px_#39d353] animate-pulse" />
          <p className="text-xs font-mono-code text-[#b1bac4] flex items-center flex-wrap justify-center gap-1.5">
            <span>Designed and built with</span>
            <span className="text-[#ff4d6d] inline-block animate-pulse text-sm leading-none" aria-label="heart">
              ❤️
            </span>
            <span>by</span>
            <a
              href="https://github.com/sarthak-027"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.06] hover:bg-[#39d353]/15 border border-white/10 hover:border-[#39d353]/45 text-white hover:text-[#4ae168] font-semibold transition-all group"
            >
              <svg className="w-3.5 h-3.5 text-[#9198a1] group-hover:text-[#4ae168] transition-colors" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
              </svg>
              <span>Sarthak Dherange</span>
              <span className="text-[10px] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
                ↗
              </span>
            </a>
          </p>
        </div>
      </footer>

      {/* HOW IT WORKS MODAL */}
      {showHowItWorks && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-panel rounded-2xl p-6 sm:p-8 border border-white/15 shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setShowHowItWorks(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#9198a1] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">🏏</span>
              <div>
                <h3 className="font-display text-3xl tracking-wide uppercase text-white">
                  How GitCric Works
                </h3>
                <p className="text-xs font-mono-code text-[#39d353]">
                  Cricket-Themed GitHub Scoring Engine
                </p>
              </div>
            </div>

            <div className="space-y-6 text-sm text-[#b1bac4]">
              <div>
                <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#39d353]" />
                  The 6 Cricket Attributes (Rated out of 99)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
                    <span className="font-bold text-[#39d353]">BAT (Batting):</span> Star power, 100★ repos, and total popularity.
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
                    <span className="font-bold text-[#58a6ff]">BWL (Bowling):</span> Versatility across languages, forks, and code contributions.
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
                    <span className="font-bold text-[#f5d076]">FLD (Fielding):</span> Gists, community participation, and follower network.
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
                    <span className="font-bold text-[#e6edf3]">FIT (Fitness):</span> Repo output stamina and account consistency over years.
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
                    <span className="font-bold text-[#f43f5e]">SPD (Speed):</span> Velocity of shipping repositories and multi-stack pace.
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
                    <span className="font-bold text-[#a371f7]">EXP (Experience):</span> Total account tenure and open-source influence.
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-white mb-2">Cricket Positions</h4>
                <ul className="list-disc list-inside space-y-1 text-xs text-[#9198a1]">
                  <li><strong className="text-white">Captain (CAP):</strong> Elite overall rating of 95+</li>
                  <li><strong className="text-white">All-rounder (ALL):</strong> Both Batting &amp; Bowling ratings &gt; 70</li>
                  <li><strong className="text-white">Batsman (BAT):</strong> Batting is the highest scoring stat</li>
                  <li><strong className="text-white">Bowler (BWL):</strong> Bowling is the highest scoring stat</li>
                  <li><strong className="text-white">Wicketkeeper (WK):</strong> Fielding is the highest scoring stat</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-white mb-2">Card Tiers</h4>
                <div className="flex flex-wrap gap-2 text-xs font-mono-code">
                  <span className="px-2.5 py-1 rounded bg-[#dfa87e]/20 text-[#f5ceb0] border border-[#c8956c]/30">Bronze (0–64)</span>
                  <span className="px-2.5 py-1 rounded bg-[#d6dce6]/20 text-[#ffffff] border border-[#d6dce6]/30">Silver (65–74)</span>
                  <span className="px-2.5 py-1 rounded bg-[#f5d076]/20 text-[#f5d076] border border-[#f5d076]/30">Gold (75–89)</span>
                  <span className="px-2.5 py-1 rounded bg-[#f3d680]/30 text-[#fff2be] border border-[#f3d680]/50 font-bold">Legend (90–99)</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setShowHowItWorks(false)}
                className="px-5 py-2 rounded-xl bg-[#39d353] hover:bg-[#4ae168] text-black font-display text-base tracking-wider transition-colors cursor-pointer"
              >
                GOT IT
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
