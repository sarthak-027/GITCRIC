export type Position = 'BAT' | 'BWL' | 'ALL' | 'WK' | 'CAP';

export type Tier = 'Bronze' | 'Silver' | 'Gold' | 'Legend';

export interface CardStats {
  bat: number; // Batting (stars, repo popularity)
  bwl: number; // Bowling (contributions, PRs, multi-lang)
  fld: number; // Fielding (gists, followers, community)
  fit: number; // Fitness (consistency, stamina)
  spd: number; // Speed (velocity, release pace)
  exp: number; // Experience (tenure, seniority)
  ovr: number; // Overall rating out of 99
}

export interface PlayerArchetype {
  name: string;
  description: string;
}

export interface TierConfig {
  name: Tier;
  minOvr: number;
  maxOvr: number;
  frameColor: string;
  textColor: string;
  glowColor: string;
  gradient: string;
  badgeBg: string;
}

export interface GitHubUserData {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  email: string | null;
  bio: string | null;
  twitter_username: string | null;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  stargazers_count: number;
  watchers_count: number;
  forks_count: number;
  open_issues_count: number;
  language: string | null;
  updated_at: string;
}

export interface ProfileCardData {
  user: GitHubUserData;
  stats: CardStats;
  tier: Tier;
  tierConfig: TierConfig;
  position: Position;
  positionLabel: string;
  archetype: PlayerArchetype;
  scoutingReport: string;
  topLanguage: string;
  countryCode: string; // ISO 2-letter flag or default
  playstyles: Playstyle[];
  attributes: {
    skillMoves: number; // 1-5 stars
    weakFoot: number; // 1-5 stars
    workRate: { attack: 'Low' | 'Med' | 'High'; defense: 'Low' | 'Med' | 'High' };
    style: string;
  };
  careerStats: {
    matches: number; // Public repos
    innings: number; // Years active
    runs: number; // Total stars or estimated contributions
    centuries: number; // Repos with 100+ stars
    highestScore: number; // Max stars on a single repo
    battingAvg: string; // Stars per repo
    strikeRate: string; // Commits/activity velocity
    wickets: number; // Forks or PR equivalent
    economy: string; // Ratio
    catches: number; // Total forks across repos
  };
  topRepos: GitHubRepo[];
}

export interface Playstyle {
  icon: string;
  name: string;
  desc: string;
  rarity?: 'gold' | 'silver' | 'bronze';
}
