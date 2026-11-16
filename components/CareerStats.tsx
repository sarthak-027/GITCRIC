'use client';

import React from 'react';
import { ProfileCardData } from '@/lib/types';
import { Star, GitFork, ExternalLink } from '@/components/Icons';

interface CareerStatsProps {
  cardData: ProfileCardData;
  className?: string;
}

export function CareerStats({ cardData, className = '' }: CareerStatsProps) {
  const { careerStats, topRepos } = cardData;

  const statsList = [
    { label: 'Matches (Repos)', value: careerStats.matches.toLocaleString() },
    { label: 'Innings (Years Active)', value: `${careerStats.innings} yrs` },
    { label: 'Runs (Stars Accumulated)', value: careerStats.runs.toLocaleString() },
    { label: 'Centuries (100★ Repos)', value: careerStats.centuries.toLocaleString() },
    { label: 'Highest Score (Peak Repo)', value: `${careerStats.highestScore.toLocaleString()}★` },
    { label: 'Batting Avg (Stars/Repo)', value: careerStats.battingAvg },
    { label: 'Strike Rate (Velocity)', value: careerStats.strikeRate },
    { label: 'Wickets (PRs/Activity)', value: careerStats.wickets.toLocaleString() },
    { label: 'Economy (Followers Ratio)', value: careerStats.economy },
    { label: 'Catches (Total Forks)', value: careerStats.catches.toLocaleString() },
  ];

  return (
    <div className={`flex flex-col gap-5 w-full ${className}`}>
      {/* CAREER SCORECARD */}
      <div className="glass-panel rounded-2xl p-5 border border-white/10 shadow-lg">
        <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="text-lg">🏏</span>
            <h3 className="font-display text-xl tracking-wider uppercase text-[#e6edf3]">
              Career Scorecard
            </h3>
          </div>
          <span className="font-mono-code text-[11px] text-[#e3b341] font-semibold bg-[#e3b341]/10 px-2 py-0.5 rounded-full border border-[#e3b341]/25">
            ICC OFFICIAL
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-white/[0.06] text-xs">
          {statsList.map((stat, i) => (
            <div key={i} className="flex items-center justify-between py-2.5">
              <span className="text-[#9198a1] font-medium">{stat.label}</span>
              <span className="font-mono-code font-bold text-[#e6edf3] text-sm">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* MATCH LOG (TOP REPOSITORIES) */}
      <div className="glass-panel rounded-2xl p-5 border border-white/10 shadow-lg">
        <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="text-base">🏆</span>
            <h3 className="font-display text-xl tracking-wider uppercase text-[#e6edf3]">
              Marquee Innings
            </h3>
          </div>
          <span className="font-mono-code text-[11px] text-[#9198a1]">
            TOP REPOS
          </span>
        </div>

        {topRepos.length === 0 ? (
          <p className="text-xs text-[#9198a1] font-mono-code py-2">
            No public repositories logged.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {topRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#39d353]/40 hover:bg-[#39d353]/[0.04] transition-all"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono-code font-bold text-sm text-[#58a6ff] group-hover:text-[#39d353] transition-colors truncate max-w-[200px]">
                    {repo.name}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#656d76] group-hover:text-white transition-colors shrink-0" />
                </div>

                {repo.description && (
                  <p className="text-xs text-[#9198a1] line-clamp-2 mb-2 leading-relaxed">
                    {repo.description}
                  </p>
                )}

                <div className="flex items-center gap-3 text-xs font-mono-code text-[#8b949e] mt-auto">
                  {repo.language && (
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#39d353]" />
                      <span>{repo.language}</span>
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-[#e3b341]">
                    <Star className="w-3 h-3 fill-current" />
                    <span>{repo.stargazers_count.toLocaleString()}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3 h-3" />
                    <span>{repo.forks_count.toLocaleString()}</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
