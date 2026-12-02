export type Position = 'BAT' | 'BWL' | 'ALL' | 'WK' | 'CAP';

export type Tier = 'Bronze' | 'Silver' | 'Gold' | 'Legend';

export interface CardStats {
  bat: number; // Batting (stars, repo popularity)
  bwl: number; // Bowling (contributions, PRs, multi-lang)
  fld: number; // Fielding (gists, followers, community)
  fit: number; // Fitness (consistency, stamina)
  spd: number; // Speed (release cadence & strike rate)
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
  pushed_at?: string;
}

export interface Playstyle {
  icon: string;
  name: string;
  desc: string;
  rarity?: 'gold' | 'silver' | 'bronze';
}

export interface CricketAttributes {
  battingHand: 'Right-Hand Bat' | 'Left-Hand Bat';
  bowlingStyle: string;
  temperament: 'Aggressive (T20 Spec)' | 'Balanced (ODI Spec)' | 'Patient (Test Spec)';
  form: number; // 1 to 5 stars
}

export interface CareerScorecardStats {
  matches: number; // Public Repos
  innings: number; // Years on GitHub
  runs: number; // Total Lifetime Contributions / Stars
  centuries: number; // 100★ Repositories
  halfCenturies: number; // 50★ Repositories
  highestScore: number; // Most Stars on Single Project
  strikeRate: string; // Commits/Week Velocity
  economy: string; // PRs vs Issue Closure Ratio
  catches: number; // Forks & Gists
}

export interface ScoutingMetric {
  key:
    | 'commits'
    | 'stars'
    | 'topRepo'
    | 'pullRequests'
    | 'followers'
    | 'languages'
    | 'issues'
    | 'codeReviews'
    | 'contributions';
  label: string;
  rawValue: number;
  displayValue: string;
  score: number; // 0 to 99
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
  attributes: CricketAttributes;
  careerStats: CareerScorecardStats;
  scoutingMetrics: ScoutingMetric[];
  topRepos: GitHubRepo[];
}
