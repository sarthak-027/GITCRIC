import { GitHubRepo, GitHubUserData, ProfileCardData } from './types';
import { buildProfileCardData, LiveGitHubCounts } from './scoring';
import { MOCK_PROFILES } from './mock-data';

async function fetchJsonSafe<T>(url: string, headers: HeadersInit): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function fetchContributionsLastYear(username: string): Promise<number | undefined> {
  try {
    const res = await fetch(
      `https://github.com/users/${encodeURIComponent(username)}/contributions`,
      {
        headers: { 'User-Agent': 'GitCric-App' },
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return undefined;
    const html = await res.text();
    // Matches e.g. "1,234 contributions in the last year"
    const match = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
    if (match && match[1]) {
      const parsed = parseInt(match[1].replace(/,/g, ''), 10);
      if (!Number.isNaN(parsed)) return parsed;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export async function fetchGitHubProfile(username: string): Promise<ProfileCardData | null> {
  const normalizedUsername = username.trim().toLowerCase();

  const headers: HeadersInit = {
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'GitCric-App',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const commitSearchHeaders: HeadersInit = {
    ...headers,
    Accept: 'application/vnd.github.cloak-preview+json, application/vnd.github.v3+json',
  };

  try {
    const userRes = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      headers,
      next: { revalidate: 3600 },
    });

    if (userRes.status === 404 || !userRes.ok) {
      for (const [key, data] of Object.entries(MOCK_PROFILES)) {
        if (key.toLowerCase() === normalizedUsername) {
          return data;
        }
      }
      return null;
    }

    const userData: GitHubUserData = await userRes.json();
    const encodedUser = encodeURIComponent(userData.login);

    // Fetch repos, events, search totals, and contributions calendar in parallel
    const [reposData, eventsData, prSearch, issueSearch, reviewSearch, commitSearch, yearlyContribs] =
      await Promise.all([
        fetchJsonSafe<GitHubRepo[]>(
          `https://api.github.com/users/${encodedUser}/repos?per_page=100&sort=updated`,
          headers
        ),
        fetchJsonSafe<Array<{ type: string; payload?: { size?: number; commits?: unknown[] } }>>(
          `https://api.github.com/users/${encodedUser}/events/public?per_page=100`,
          headers
        ),
        fetchJsonSafe<{ total_count?: number }>(
          `https://api.github.com/search/issues?q=author:${encodedUser}+type:pr&per_page=1`,
          headers
        ),
        fetchJsonSafe<{ total_count?: number }>(
          `https://api.github.com/search/issues?q=author:${encodedUser}+type:issue&per_page=1`,
          headers
        ),
        fetchJsonSafe<{ total_count?: number }>(
          `https://api.github.com/search/issues?q=reviewed-by:${encodedUser}+type:pr&per_page=1`,
          headers
        ),
        fetchJsonSafe<{ total_count?: number }>(
          `https://api.github.com/search/commits?q=author:${encodedUser}&per_page=1`,
          commitSearchHeaders
        ),
        fetchContributionsLastYear(userData.login),
      ]);

    const repos: GitHubRepo[] = Array.isArray(reposData) ? reposData : [];

    let recentCommitCount = 0;
    if (Array.isArray(eventsData)) {
      for (const ev of eventsData) {
        if (ev.type === 'PushEvent') {
          recentCommitCount += ev.payload?.size ?? ev.payload?.commits?.length ?? 1;
        }
      }
    }

    const liveCounts: LiveGitHubCounts = {
      recentCommitCount,
      commits: typeof commitSearch?.total_count === 'number' ? commitSearch.total_count : undefined,
      pullRequests: typeof prSearch?.total_count === 'number' ? prSearch.total_count : undefined,
      issues: typeof issueSearch?.total_count === 'number' ? issueSearch.total_count : undefined,
      codeReviews: typeof reviewSearch?.total_count === 'number' ? reviewSearch.total_count : undefined,
      contributions: yearlyContribs,
    };

    return buildProfileCardData(userData, repos, liveCounts);
  } catch (err) {
    console.error('Error fetching GitHub profile:', err);

    for (const [key, data] of Object.entries(MOCK_PROFILES)) {
      if (key.toLowerCase() === normalizedUsername) {
        return data;
      }
    }
    return null;
  }
}
