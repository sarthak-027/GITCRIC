import {
  CardStats,
  GitHubRepo,
  GitHubUserData,
  Playstyle,
  ProfileCardData,
} from './types';
import { getTier } from './tiers';
import { determinePosition } from './positions';
import { determineArchetype } from './archetypes';

function normalize(val: number, min: number, max: number): number {
  if (max === min) return 0;
  return Math.min(Math.max((val - min) / (max - min), 0), 1);
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

function daysSince(dateString: string): number {
  const then = new Date(dateString).getTime();
  const now = Date.now();
  const diffTime = Math.max(0, now - then);
  return Math.max(1, Math.floor(diffTime / (1000 * 60 * 60 * 24)));
}

export function calculateStats(
  user: GitHubUserData,
  repos: GitHubRepo[]
): CardStats {
  const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  const totalForks = repos.reduce((sum, r) => sum + (r.forks_count || 0), 0);
  const languages = new Set(
    repos.map((r) => r.language).filter((l): l is string => Boolean(l))
  );
  const accountAgeDays = daysSince(user.created_at);
  const accountAgeYears = accountAgeDays / 365.25;

  const reposOver100Stars = repos.filter(
    (r) => (r.stargazers_count || 0) >= 100
  ).length;

  // BAT (Batting) — star power & repo popularity
  const bat = clamp(
    Math.round(
      normalize(totalStars, 0, 25000) * 50 +
        normalize(reposOver100Stars, 0, 15) * 30 +
        normalize(user.followers, 0, 5000) * 20
    ),
    35,
    99
  );

  // BWL (Bowling) — contributions to others, repos, forks, versatility
  const bwl = clamp(
    Math.round(
      normalize(user.public_repos, 0, 150) * 40 +
        normalize(totalForks, 0, 3000) * 35 +
        normalize(languages.size, 0, 12) * 25
    ),
    35,
    99
  );

  // FLD (Fielding) — community participation
  const fld = clamp(
    Math.round(
      normalize(user.public_gists, 0, 50) * 30 +
        normalize(user.followers, 0, 2500) * 40 +
        normalize(user.following, 0, 500) * 30
    ),
    35,
    99
  );

  // FIT (Fitness) — consistency & recent activity
  const fit = clamp(
    Math.round(
      normalize(user.public_repos, 0, 80) * 50 +
        normalize(accountAgeYears, 0, 12) * 50
    ),
    35,
    99
  );

  // SPD (Speed) — velocity of output
  const reposPerYear = user.public_repos / Math.max(accountAgeYears, 0.5);
  const spd = clamp(
    Math.round(
      normalize(reposPerYear, 0, 25) * 60 +
        normalize(languages.size, 0, 8) * 40
    ),
    35,
    99
  );

  // EXP (Experience) — tenure & influence
  const exp = clamp(
    Math.round(
      normalize(accountAgeYears, 0, 15) * 40 +
        normalize(user.followers, 0, 10000) * 35 +
        normalize(user.public_repos, 0, 200) * 25
    ),
    35,
    99
  );

  const ovr = clamp(Math.round((bat + bwl + fld + fit + spd + exp) / 6), 40, 99);

  return { bat, bwl, fld, fit, spd, exp, ovr };
}

export function inferCountryCode(location: string | null): string {
  if (!location) return 'IN';
  const loc = location.toLowerCase();
  if (loc.includes('india') || loc.includes('bangalore') || loc.includes('delhi') || loc.includes('mumbai') || loc.includes('hyderabad') || loc.includes('chennai') || loc.includes('pune') || loc.includes('bengaluru')) return 'IN';
  if (loc.includes('united states') || loc.includes('usa') || loc.includes('san francisco') || loc.includes('ca') || loc.includes('ny') || loc.includes('seattle') || loc.includes('austin')) return 'US';
  if (loc.includes('uk') || loc.includes('united kingdom') || loc.includes('england') || loc.includes('london')) return 'GB';
  if (loc.includes('australia') || loc.includes('sydney') || loc.includes('melbourne')) return 'AU';
  if (loc.includes('canada') || loc.includes('toronto') || loc.includes('vancouver')) return 'CA';
  if (loc.includes('germany') || loc.includes('berlin') || loc.includes('munich')) return 'DE';
  if (loc.includes('france') || loc.includes('paris')) return 'FR';
  if (loc.includes('sweden') || loc.includes('stockholm')) return 'SE';
  if (loc.includes('japan') || loc.includes('tokyo')) return 'JP';
  if (loc.includes('brazil') || loc.includes('sao paulo')) return 'BR';
  if (loc.includes('pakistan') || loc.includes('lahore') || loc.includes('karachi')) return 'PK';
  if (loc.includes('new zealand') || loc.includes('auckland')) return 'NZ';
  if (loc.includes('south africa') || loc.includes('cape town')) return 'ZA';
  if (loc.includes('netherlands') || loc.includes('amsterdam')) return 'NL';
  if (loc.includes('singapore')) return 'SG';
  return 'IN';
}

export function buildProfileCardData(
  user: GitHubUserData,
  repos: GitHubRepo[]
): ProfileCardData {
  const stats = calculateStats(user, repos);
  const tierConfig = getTier(stats.ovr);
  const positionInfo = determinePosition(stats);

  const langCounts: Record<string, number> = {};
  for (const r of repos) {
    if (r.language) {
      langCounts[r.language] = (langCounts[r.language] || 0) + 1;
    }
  }

  const sortedLangs = Object.entries(langCounts).sort((a, b) => b[1] - a[1]);
  const topLanguage = sortedLangs.length > 0 ? sortedLangs[0][0] : 'Code';
  const languageCount = Object.keys(langCounts).length;

  const archetype = determineArchetype(stats, languageCount);

  // Playstyles
  const playstyles: Playstyle[] = [];
  const accountAgeYears = daysSince(user.created_at) / 365.25;
  const reposOver100Stars = repos.filter((r) => (r.stargazers_count || 0) >= 100).length;
  const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  const totalForks = repos.reduce((sum, r) => sum + (r.forks_count || 0), 0);

  if (accountAgeYears >= 15) {
    playstyles.push({
      icon: '🛡️',
      name: 'Veteran+',
      desc: '15+ legendary years mastering open source crease',
      rarity: 'gold',
    });
  } else if (accountAgeYears >= 10) {
    playstyles.push({
      icon: '🎖️',
      name: 'Veteran',
      desc: '10+ resilient years anchoring GitHub repos',
      rarity: 'silver',
    });
  }

  if (reposOver100Stars >= 5 || stats.ovr >= 90) {
    playstyles.push({
      icon: '🏏',
      name: 'Captain',
      desc: 'Inspires with multiple marquee 100★ repositories',
      rarity: 'gold',
    });
  }

  const topLangPct = sortedLangs.length > 0 && repos.length > 0 ? sortedLangs[0][1] / repos.length : 0;
  if (topLangPct >= 0.75 && repos.length >= 5) {
    playstyles.push({
      icon: '🎯',
      name: 'Specialist',
      desc: `Over 75% precision strikes in ${topLanguage}`,
      rarity: 'silver',
    });
  }

  if (languageCount >= 5) {
    playstyles.push({
      icon: '🌍',
      name: 'Globetrotter',
      desc: `Effortless strokes across ${languageCount} programming languages`,
      rarity: 'gold',
    });
  }

  if (stats.spd >= 78) {
    playstyles.push({
      icon: '⚡',
      name: 'Express Pace',
      desc: 'Blazing commit rhythm firing rapid-fire releases',
      rarity: 'gold',
    });
  }

  if (stats.fit >= 78) {
    playstyles.push({
      icon: '🧱',
      name: 'The Wall',
      desc: 'Unshakeable defense and consistent daily activity',
      rarity: 'silver',
    });
  }

  // Attributes
  const skillMoves = clamp(Math.min(5, Math.max(1, Math.ceil(languageCount / 2))), 1, 5);
  const statValues = [stats.bat, stats.bwl, stats.fld, stats.fit, stats.spd, stats.exp].sort((a, b) => a - b);
  const weakestAvg = (statValues[0] + statValues[1] + statValues[2]) / 3;
  const weakFoot = clamp(Math.min(5, Math.max(1, Math.round(weakestAvg / 20))), 1, 5);

  const workRate: { attack: 'Low' | 'Med' | 'High'; defense: 'Low' | 'Med' | 'High' } = {
    attack: stats.bat > 75 ? 'High' : stats.bat > 55 ? 'Med' : 'Low',
    defense: stats.bwl > 75 ? 'High' : stats.bwl > 55 ? 'Med' : 'Low',
  };

  const style = stats.spd > 80 ? 'Aggressive' : stats.fit > 75 ? 'Steady' : stats.bwl > 75 ? 'Measured' : 'Dynamic';

  // Career stats
  const highestScore = repos.reduce((max, r) => Math.max(max, r.stargazers_count || 0), 0);
  const battingAvg = repos.length > 0 ? (totalStars / repos.length).toFixed(1) : '0.0';
  const strikeRate = (Math.max(1, user.public_repos * 1.8) / Math.max(1, accountAgeYears)).toFixed(1);
  const wickets = Math.round(totalForks * 0.8 + user.public_gists * 2);
  const issuePrRatio = (user.public_repos > 0 ? (user.following / Math.max(1, user.public_repos)).toFixed(2) : '1.00');

  // Top 5 repos by stars
  const topRepos = [...repos]
    .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
    .slice(0, 5);

  return {
    user,
    stats,
    tier: tierConfig.name,
    tierConfig,
    position: positionInfo.code,
    positionLabel: positionInfo.name,
    archetype,
    scoutingReport: `${positionInfo.role.toLowerCase()}: ${positionInfo.tagline.toLowerCase()}`,
    topLanguage,
    countryCode: inferCountryCode(user.location),
    playstyles,
    attributes: {
      skillMoves,
      weakFoot,
      workRate,
      style,
    },
    careerStats: {
      matches: user.public_repos,
      innings: Math.max(1, Math.floor(accountAgeYears)),
      runs: totalStars,
      centuries: reposOver100Stars,
      highestScore,
      battingAvg,
      strikeRate,
      wickets,
      economy: issuePrRatio,
      catches: totalForks,
    },
    topRepos,
  };
}
