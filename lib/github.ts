import { GitHubRepo, GitHubUserData, ProfileCardData } from './types';
import { buildProfileCardData } from './scoring';
import { MOCK_PROFILES } from './mock-data';

export async function fetchGitHubProfile(username: string): Promise<ProfileCardData | null> {
  const normalizedUsername = username.trim().toLowerCase();

  const headers: HeadersInit = {
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'GitCric-App',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const userRes = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      headers,
      next: { revalidate: 3600 }, // Cache 1 hour
    });

    if (userRes.status === 404) {
      // Check if it's in our mock profiles before returning null
      for (const [key, data] of Object.entries(MOCK_PROFILES)) {
        if (key.toLowerCase() === normalizedUsername) {
          return data;
        }
      }
      return null;
    }

    if (!userRes.ok) {
      // Rate limited or error: Check mock fallback
      console.warn(`GitHub API user response not OK (${userRes.status}). Checking mock data fallback for:`, username);
      for (const [key, data] of Object.entries(MOCK_PROFILES)) {
        if (key.toLowerCase() === normalizedUsername) {
          return data;
        }
      }
      // If not in mock data and rate limit hit, return null
      return null;
    }

    const userData: GitHubUserData = await userRes.json();

    // Fetch repositories
    let repos: GitHubRepo[] = [];
    try {
      const reposRes = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      );

      if (reposRes.ok) {
        repos = await reposRes.json();
      }
    } catch (repoErr) {
      console.error('Error fetching user repos:', repoErr);
    }

    // Build complete card data
    return buildProfileCardData(userData, repos);
  } catch (err) {
    console.error('Error fetching GitHub profile:', err);

    // Fallback to mock profiles if available
    for (const [key, data] of Object.entries(MOCK_PROFILES)) {
      if (key.toLowerCase() === normalizedUsername) {
        return data;
      }
    }
    return null;
  }
}
