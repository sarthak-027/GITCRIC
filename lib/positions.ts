import { CardStats, Position } from './types';

export interface PositionInfo {
  code: Position;
  name: string;
  role: string;
  tagline: string;
}

export const POSITION_INFO: Record<Position, PositionInfo> = {
  CAP: {
    code: 'CAP',
    name: 'Captain',
    role: 'Skipper & Field Marshall',
    tagline: 'Leading from the front with mastery and elite command',
  },
  ALL: {
    code: 'ALL',
    name: 'All-rounder',
    role: 'Dual Threat Powerhouse',
    tagline: 'Dominates with both bat and ball across all formats',
  },
  BAT: {
    code: 'BAT',
    name: 'Batsman',
    role: 'Top-Order Run Machine',
    tagline: 'Piles on stars and delivers clutch repo masterclasses',
  },
  BWL: {
    code: 'BWL',
    name: 'Bowler',
    role: 'Pace & Spin Spearhead',
    tagline: 'Tears through blockers with relentless PR contributions',
  },
  WK: {
    code: 'WK',
    name: 'Wicketkeeper',
    role: 'Behind the Stumps Catalyst',
    tagline: 'Catches every issue and anchors community discussions',
  },
};

export function determinePosition(stats: CardStats): PositionInfo {
  // Captain: Top 1% overall rating (95+)
  if (stats.ovr >= 95) {
    return POSITION_INFO.CAP;
  }

  // All-rounder: BAT and BWL are both above 70
  if (stats.bat >= 70 && stats.bwl >= 70) {
    return POSITION_INFO.ALL;
  }

  // Wicketkeeper: FLD is highest stat
  if (stats.fld > stats.bat && stats.fld > stats.bwl && stats.fld > stats.spd && stats.fld > stats.fit) {
    return POSITION_INFO.WK;
  }

  // Batsman: BAT is higher or equal to BWL
  if (stats.bat >= stats.bwl) {
    return POSITION_INFO.BAT;
  }

  // Bowler: BWL is highest
  return POSITION_INFO.BWL;
}
