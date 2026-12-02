import {
  CardStats,
  CricketAttributes,
  CareerScorecardStats,
  GitHubRepo,
  GitHubUserData,
  Playstyle,
  Position,
  ProfileCardData,
  ScoutingMetric,
  Tier,
} from './types';
import { getTier } from './tiers';
import { POSITION_INFO } from './positions';

export interface GitHubScoutingInput {
  commits: number;
  starsEarned: number;
  topRepoReach: number;
  pullRequests: number;
  followers: number;
  languages: number;
  issues: number;
  codeReviews: number;
  contributions: number;
  publicRepos: number;
  publicGists: number;
  totalForks: number;
  centuries: number;
  halfCenturies: number;
  accountAgeYears: number;
  following: number;
}

export interface CricketRating {
  bat: number;
  bwl: number;
  fld: number;
  fit: number;
  spd: number;
  exp: number;
  ovr: number;
  tier: Tier;
  position: Position;
  battingHand: 'Right-Hand Bat' | 'Left-Hand Bat';
  bowlingStyle: string;
  archetype: string;
  scoutingMetrics: ScoutingMetric[];
}

function daysSince(dateString: string): number {
  const then = new Date(dateString).getTime();
  const now = Date.now();
  const diffTime = Math.max(0, now - then);
  return Math.max(1, Math.floor(diffTime / (1000 * 60 * 60 * 24)));
}

/**
 * Calibrated logarithmic 0-99 metric scaler matching the Scouting Metrics chart:
 * 2 PRs -> 14, 3 issues -> 19, 2 languages -> 39, 39k contributions -> 97, 4k commits -> 99
 */
export function logScale99(value: number, maxRef: number): number {
  if (value <= 0) return 0;
  const clamped = Math.min(value, maxRef);
  const score = (Math.log10(clamped + 1) / Math.log10(maxRef + 1)) * 99;
  return Math.min(99, Math.max(1, Math.round(score)));
}

export function formatMetricCount(value: number, unitSingular: string, unitPlural: string): string {
  const unit = value === 1 ? unitSingular : unitPlural;
  if (value >= 10000) {
    return `${Math.round(value / 1000)}k ${unit}`;
  }
  if (value >= 1000) {
    const k = value / 1000;
    const formatted = k % 1 < 0.1 ? `${Math.floor(k)}k` : `${k.toFixed(1).replace(/\.0$/, '')}k`;
    return `${formatted} ${unit}`;
  }
  return `${value.toLocaleString()} ${unit}`;
}

export function calculateCricketStats(data: GitHubScoutingInput): CricketRating {
  // 1. Score all 9 Scouting Metrics on a 0-99 scale
  const commitsScore = logScale99(data.commits, 4000);
  const starsScore = logScale99(data.starsEarned, 50000);
  const topRepoScore = logScale99(data.topRepoReach, 40000);
  const prScore = logScale99(data.pullRequests, 2000);
  const followersScore = logScale99(data.followers, 50000);
  const languagesScore = logScale99(data.languages, 15);
  const issuesScore = logScale99(data.issues, 1500);
  const reviewsScore = logScale99(data.codeReviews, 2000);
  const contributionsScore = logScale99(data.contributions, 50000);

  const scoutingMetrics: ScoutingMetric[] = [
    {
      key: 'commits',
      label: 'Commits',
      rawValue: data.commits,
      displayValue: formatMetricCount(data.commits, 'commit', 'commits'),
      score: commitsScore,
    },
    {
      key: 'stars',
      label: 'Stars earned',
      rawValue: data.starsEarned,
      displayValue: formatMetricCount(data.starsEarned, 'star', 'stars'),
      score: starsScore,
    },
    {
      key: 'topRepo',
      label: 'Top repo reach',
      rawValue: data.topRepoReach,
      displayValue: formatMetricCount(data.topRepoReach, 'star', 'stars'),
      score: topRepoScore,
    },
    {
      key: 'pullRequests',
      label: 'Pull requests',
      rawValue: data.pullRequests,
      displayValue: formatMetricCount(data.pullRequests, 'PR', 'PRs'),
      score: prScore,
    },
    {
      key: 'followers',
      label: 'Followers',
      rawValue: data.followers,
      displayValue: formatMetricCount(data.followers, 'follower', 'followers'),
      score: followersScore,
    },
    {
      key: 'languages',
      label: 'Languages',
      rawValue: data.languages,
      displayValue: formatMetricCount(data.languages, 'language', 'languages'),
      score: languagesScore,
    },
    {
      key: 'issues',
      label: 'Issues',
      rawValue: data.issues,
      displayValue: formatMetricCount(data.issues, 'issue', 'issues'),
      score: issuesScore,
    },
    {
      key: 'codeReviews',
      label: 'Code reviews',
      rawValue: data.codeReviews,
      displayValue: formatMetricCount(data.codeReviews, 'review', 'reviews'),
      score: reviewsScore,
    },
    {
      key: 'contributions',
      label: 'Contributions',
      rawValue: data.contributions,
      displayValue: formatMetricCount(data.contributions, 'contribution', 'contributions'),
      score: contributionsScore,
    },
  ];

  // 2. Map the 9 Scouting Metrics into the 6 Cricket Attributes (35-99)
  const clampStat = (v: number) => Math.min(99, Math.max(35, Math.round(v)));

  // BAT (Batting): Stars earned + Top repo reach + Followers
  const bat = clampStat(starsScore * 0.45 + topRepoScore * 0.35 + followersScore * 0.2);

  // BWL (Bowling): Pull requests + Code reviews + Languages + Commits support
  const bwl = clampStat(
    prScore * 0.35 + reviewsScore * 0.25 + languagesScore * 0.2 + contributionsScore * 0.2
  );

  // FLD (Fielding): Issues + Followers + Languages + Reviews
  const fld = clampStat(
    issuesScore * 0.35 + followersScore * 0.3 + languagesScore * 0.2 + reviewsScore * 0.15
  );

  // FIT (Fitness): Contributions + Commits stamina
  const fit = clampStat(contributionsScore * 0.6 + commitsScore * 0.4);

  // SPD (Speed / Strike Rate): Commits velocity + Contributions + Languages
  const spd = clampStat(commitsScore * 0.65 + contributionsScore * 0.2 + languagesScore * 0.15);

  // EXP (Experience): Account tenure + Contributions + Stars earned
  const ageScore = Math.min(99, Math.round(30 + Math.min(data.accountAgeYears, 15) * 4.6));
  const exp = clampStat(ageScore * 0.45 + contributionsScore * 0.35 + starsScore * 0.2);

  // 3. Overall Rating (OVR) driven by Scouting Metrics & Cricket Stats
  const ovr = Math.min(
    99,
    Math.max(
      40,
      Math.round(
        bat * 0.24 +
          bwl * 0.16 +
          fld * 0.14 +
          fit * 0.18 +
          spd * 0.13 +
          exp * 0.15
      )
    )
  );

  // Tier assignment
  let tier: Tier = 'Bronze';
  if (ovr >= 90) tier = 'Legend';
  else if (ovr >= 75) tier = 'Gold';
  else if (ovr >= 65) tier = 'Silver';

  // Position Logic
  let position: Position = 'BAT';
  if (ovr >= 94) position = 'CAP';
  else if (bat >= 72 && bwl >= 70) position = 'ALL';
  else if (bwl > bat && bwl >= fld) position = 'BWL';
  else if (fld > bat && fld > bwl) position = 'WK';
  else position = 'BAT';

  // Cricket Attributes
  const battingHand: 'Right-Hand Bat' | 'Left-Hand Bat' =
    data.publicRepos % 2 === 0 ? 'Right-Hand Bat' : 'Left-Hand Bat';
  const bowlingStyles = [
    'Right-arm Fast',
    'Right-arm Leg-break Spin',
    'Left-arm Orthodox Spin',
    'Right-arm Medium Pacer',
    'Right-arm Off-break',
  ];
  const bowlingStyle = bowlingStyles[data.languages % bowlingStyles.length];

  // Archetype
  let archetype = 'Solid Middle-Order Batter';
  if (position === 'CAP') archetype = 'Legendary Captain Cool';
  else if (position === 'ALL') archetype = 'Game-Changing All-Rounder';
  else if (bat >= 88 && spd >= 80) archetype = 'Explosive Power Hitter';
  else if (bat >= 85) archetype = 'The Wall (Classical Anchor)';
  else if (bwl >= 85 && spd >= 80) archetype = 'Express Pace Spearhead';
  else if (bwl >= 85) archetype = 'Mystery Spin Wizard';
  else if (fit >= 85) archetype = 'Ironman Test Matcher';

  return {
    bat,
    bwl,
    fld,
    fit,
    spd,
    exp,
    ovr,
    tier,
    position,
    battingHand,
    bowlingStyle,
    archetype,
    scoutingMetrics,
  };
}

export function inferCountryCode(location: string | null): string {
  if (!location) return 'IN';
  const loc = location.toLowerCase();
  if (
    loc.includes('india') ||
    loc.includes('bangalore') ||
    loc.includes('delhi') ||
    loc.includes('mumbai') ||
    loc.includes('hyderabad') ||
    loc.includes('chennai') ||
    loc.includes('pune') ||
    loc.includes('bengaluru')
  )
    return 'IN';
  if (
    loc.includes('united states') ||
    loc.includes('usa') ||
    loc.includes('san francisco') ||
    loc.includes(', ca') ||
    loc.includes(', ny') ||
    loc.includes('seattle') ||
    loc.includes('austin') ||
    loc.includes('portland')
  )
    return 'US';
  if (
    loc.includes('uk') ||
    loc.includes('united kingdom') ||
    loc.includes('england') ||
    loc.includes('london')
  )
    return 'GB';
  if (
    loc.includes('australia') ||
    loc.includes('sydney') ||
    loc.includes('melbourne')
  )
    return 'AU';
  if (
    loc.includes('canada') ||
    loc.includes('toronto') ||
    loc.includes('vancouver')
  )
    return 'CA';
  if (
    loc.includes('germany') ||
    loc.includes('berlin') ||
    loc.includes('munich')
  )
    return 'DE';
  if (loc.includes('france') || loc.includes('paris')) return 'FR';
  if (loc.includes('sweden') || loc.includes('stockholm')) return 'SE';
  if (loc.includes('japan') || loc.includes('tokyo')) return 'JP';
  if (loc.includes('brazil') || loc.includes('sao paulo')) return 'BR';
  if (
    loc.includes('pakistan') ||
    loc.includes('lahore') ||
    loc.includes('karachi')
  )
    return 'PK';
  if (loc.includes('new zealand') || loc.includes('auckland')) return 'NZ';
  if (loc.includes('south africa') || loc.includes('cape town')) return 'ZA';
  if (loc.includes('netherlands') || loc.includes('amsterdam')) return 'NL';
  if (loc.includes('singapore')) return 'SG';
  return 'IN';
}

export interface LiveGitHubCounts {
  commits?: number;
  pullRequests?: number;
  issues?: number;
  codeReviews?: number;
  contributions?: number;
  recentCommitCount?: number;
}

export function buildProfileCardData(
  user: GitHubUserData,
  repos: GitHubRepo[],
  liveCounts: LiveGitHubCounts = {}
): ProfileCardData {
  const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  const topRepoReach = repos.reduce(
    (max, r) => Math.max(max, r.stargazers_count || 0),
    0
  );
  const totalForks = repos.reduce((sum, r) => sum + (r.forks_count || 0), 0);
  const centuries = repos.filter((r) => (r.stargazers_count || 0) >= 100).length;
  const halfCenturies = repos.filter(
    (r) => (r.stargazers_count || 0) >= 50 && (r.stargazers_count || 0) < 100
  ).length;
  const totalOpenIssues = repos.reduce(
    (sum, r) => sum + (r.open_issues_count || 0),
    0
  );

  const langCounts: Record<string, number> = {};
  for (const r of repos) {
    if (r.language) {
      langCounts[r.language] = (langCounts[r.language] || 0) + 1;
    }
  }
  const sortedLangs = Object.entries(langCounts).sort((a, b) => b[1] - a[1]);
  const topLanguage = sortedLangs.length > 0 ? sortedLangs[0][0] : 'Code';
  const languageCount = Object.keys(langCounts).length;

  const accountAgeYears = Math.max(0.5, daysSince(user.created_at) / 365.25);
  const activeReposPastYear = repos.filter(
    (r) => daysSince(r.pushed_at || r.updated_at) <= 365
  ).length;
  const recentCommits = liveCounts.recentCommitCount ?? 0;

  // Use live GitHub search/contribution counts when available, with realistic fallback estimates
  const commits =
    liveCounts.commits !== undefined
      ? liveCounts.commits
      : Math.max(recentCommits * 8, activeReposPastYear * 28 + user.public_repos * 12);

  const pullRequests =
    liveCounts.pullRequests !== undefined
      ? liveCounts.pullRequests
      : Math.max(0, Math.round(user.public_repos * 0.4 + recentCommits * 0.25));

  const issues =
    liveCounts.issues !== undefined
      ? liveCounts.issues
      : Math.max(0, Math.round(totalOpenIssues * 0.25 + user.public_repos * 0.3));

  const codeReviews =
    liveCounts.codeReviews !== undefined
      ? liveCounts.codeReviews
      : Math.max(0, Math.round(pullRequests * 0.6));

  const contributions =
    liveCounts.contributions !== undefined
      ? Math.max(liveCounts.contributions, commits)
      : commits + pullRequests + issues + codeReviews + user.public_repos * 6;

  const rating = calculateCricketStats({
    commits,
    starsEarned: totalStars,
    topRepoReach,
    pullRequests,
    followers: user.followers,
    languages: languageCount,
    issues,
    codeReviews,
    contributions,
    publicRepos: user.public_repos,
    publicGists: user.public_gists,
    totalForks,
    centuries,
    halfCenturies,
    accountAgeYears,
    following: user.following,
  });

  const stats: CardStats = {
    bat: rating.bat,
    bwl: rating.bwl,
    fld: rating.fld,
    fit: rating.fit,
    spd: rating.spd,
    exp: rating.exp,
    ovr: rating.ovr,
  };

  const tierConfig = getTier(rating.ovr);
  const positionInfo = POSITION_INFO[rating.position];

  const playstyles: Playstyle[] = [];
  if (centuries >= 1) {
    playstyles.push({
      icon: '🏏',
      name: 'Centurion',
      desc: `Authored ${centuries} marquee ${centuries === 1 ? 'repository' : 'repositories'} with 100+ stars`,
      rarity: 'gold',
    });
  }
  if (commits >= 1000 || rating.spd >= 78) {
    playstyles.push({
      icon: '⚡',
      name: 'Express Delivery',
      desc: 'High-octane release cadence and rapid commit velocity',
      rarity: 'gold',
    });
  }
  if (accountAgeYears >= 5) {
    playstyles.push({
      icon: '🛡️',
      name: 'The Wall',
      desc: `${Math.floor(accountAgeYears)}+ years defending the open-source crease with steady output`,
      rarity: accountAgeYears >= 10 ? 'gold' : 'silver',
    });
  }
  if (issues >= 20 || pullRequests >= 20 || rating.fld >= 65) {
    playstyles.push({
      icon: '🧤',
      name: 'Safe Hands',
      desc: 'Sharp issue triaging, PRs, and responsive repository maintenance',
      rarity: 'silver',
    });
  }
  if (languageCount >= 5) {
    playstyles.push({
      icon: '🌐',
      name: 'Overseas Pro',
      desc: `Adapts across ${languageCount} programming languages and overseas conditions`,
      rarity: 'gold',
    });
  }

  const temperament: CricketAttributes['temperament'] =
    rating.spd >= 75
      ? 'Aggressive (T20 Spec)'
      : rating.fit >= 70
      ? 'Balanced (ODI Spec)'
      : 'Patient (Test Spec)';

  const form = Math.min(5, Math.max(1, Math.round((rating.fit + rating.spd) / 38)));

  const attributes: CricketAttributes = {
    battingHand: rating.battingHand,
    bowlingStyle: rating.bowlingStyle,
    temperament,
    form,
  };

  const strikeRate = ((commits / Math.max(1, accountAgeYears * 52)) * 12).toFixed(1);
  const economy = ((pullRequests + codeReviews + 5) / Math.max(1, issues + 5)).toFixed(2);

  const careerStats: CareerScorecardStats = {
    matches: user.public_repos,
    innings: Math.max(1, Math.floor(accountAgeYears)),
    runs: contributions,
    centuries,
    halfCenturies,
    highestScore: topRepoReach,
    strikeRate,
    economy,
    catches: totalForks + user.public_gists,
  };

  const topRepos = [...repos]
    .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
    .slice(0, 5);

  return {
    user,
    stats,
    tier: tierConfig.name,
    tierConfig,
    position: rating.position,
    positionLabel: positionInfo.name,
    archetype: {
      name: rating.archetype,
      description: `${positionInfo.role} — ${positionInfo.tagline}`,
    },
    scoutingReport: `${positionInfo.role.toLowerCase()}: ${positionInfo.tagline.toLowerCase()}`,
    topLanguage,
    countryCode: inferCountryCode(user.location),
    playstyles,
    attributes,
    careerStats,
    scoutingMetrics: rating.scoutingMetrics,
    topRepos,
  };
}
