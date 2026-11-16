'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mascot } from '@/components/Mascot';
import { SearchForm } from '@/components/SearchForm';
import { CardFan } from '@/components/CardFan';
import { LiveCounter } from '@/components/LiveCounter';
import { StarButton } from '@/components/StarButton';
import { Coffee, HelpCircle, X, ExternalLink, Sparkles } from '@/components/Icons';

export default function HomePage() {
  const [showHowItWorks, setShowHowItWorks] = useState(false);

  return (
    <main className="relative flex flex-col min-h-screen justify-between px-6 sm:px-12 lg:px-20 py-6 overflow-hidden">
      {/* TOP HEADER BAR */}
      <header className="w-full flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <Mascot size={36} animate={false} />
          <span className="font-display text-2xl tracking-wider text-white">
            GIT<span className="text-[#39d353]">CRIC</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowHowItWorks(true)}
            className="text-xs font-mono-code text-[#9198a1] hover:text-[#39d353] transition-colors cursor-pointer hidden sm:flex items-center gap-1.5"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>how it works</span>
          </button>
          <StarButton initialStars={1840} />
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="flex-1 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 my-auto py-10 z-10">
        {/* LEFT COLUMN: HERO TEXT & SEARCH */}
        <div className="flex flex-col items-start max-w-[560px] text-left">
          {/* Mascot Header */}
          <div className="mb-4">
            <Mascot size={84} animate={true} />
          </div>

          {/* Tournament Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161b22]/90 border border-white/10 mb-6 shadow-sm">
            <span className="font-mono-code text-[11px] font-bold tracking-wider text-[#e6edf3]">
              GITHUB
            </span>
            <span className="text-[#39d353] font-bold text-xs">×</span>
            <span className="font-display text-sm tracking-wider text-[#39d353]">
              ICC T20 WORLD CUP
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
          <p className="text-[#9198a1] text-base sm:text-lg leading-relaxed max-w-[420px] mb-8 font-normal">
            Your GitHub stats, turned into a Cricket-style player card rated out of 99.
          </p>

          {/* Search Form */}
          <SearchForm className="mb-8" />

          {/* Live Counter & Info */}
          <div className="flex items-center gap-6 pt-2">
            <LiveCounter />
            <button
              onClick={() => setShowHowItWorks(true)}
              className="text-xs font-mono-code text-[#9198a1] hover:text-[#39d353] transition-colors underline underline-offset-4 cursor-pointer sm:hidden"
            >
              how it works
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: FANNED SHOWCASE CARDS */}
        <div className="w-full lg:w-auto flex items-center justify-center">
          <CardFan />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full flex flex-col sm:flex-row items-center justify-between py-4 text-xs font-mono-code text-[#656d76] z-10 gap-2 border-t border-white/[0.04] mt-6">
        <div>
          Built by <span className="text-[#e6edf3] font-semibold">@GitCric</span> &amp; amazing open-source contributors
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowHowItWorks(true)}
            className="hover:text-[#39d353] transition-colors cursor-pointer"
          >
            Scoring Rules
          </button>
          <span>·</span>
          <span className="text-[#39d353]">Live GitHub REST Engine</span>
        </div>
      </footer>

      {/* FLOATING ACTION BUTTONS (BOTTOM-RIGHT) */}
      <div className="fixed bottom-6 right-6 flex flex-col sm:flex-row items-end sm:items-center gap-2.5 z-50">
        {/* Buy Me A Coffee */}
        <a
          href="https://buymeacoffee.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#161b22]/95 hover:bg-[#21262d] border border-white/10 hover:border-[#ffd644]/40 text-xs font-mono-code text-[#e6edf3] shadow-xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 group"
        >
          <Coffee className="w-3.5 h-3.5 text-[#ffd644] group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline">Buy me a coffee</span>
        </a>

        {/* Product Hunt Upvote */}
        <a
          href="https://www.producthunt.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#ff6154]/10 hover:bg-[#ff6154]/20 border border-[#ff6154]/30 hover:border-[#ff6154]/60 text-xs font-mono-code text-[#ff6154] font-semibold shadow-xl backdrop-blur-md transition-all hover:scale-105 active:scale-95"
        >
          <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#ff6154] text-white text-[10px] font-bold leading-none">
            P
          </span>
          <span className="hidden sm:inline">Upvote Product Hunt</span>
        </a>
      </div>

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
