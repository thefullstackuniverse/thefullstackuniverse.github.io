import { useEffect, useState } from 'react';

export interface GitHubRepoStats {
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
}

type RepoMap = Record<string, GitHubRepoStats>;

interface GitHubApiRepo {
  full_name: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  pushed_at: string;
}

const CACHE_KEY = 'fsu_github_repos_v1';
const CACHE_TTL_MS = 1000 * 60 * 30;

export function useGitHubRepos(username: string): RepoMap {
  const [repos, setRepos] = useState<RepoMap>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = window.sessionStorage.getItem(CACHE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw) as { ts: number; data: RepoMap };
      if (Date.now() - parsed.ts < CACHE_TTL_MS) {
        return parsed.data;
      }
    } catch {
      // Ignore storage errors and fall back to network/static data
    }
    return {};
  });

  useEffect(() => {
    if (Object.keys(repos).length > 0) return;

    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=10`,
          { signal: controller.signal },
        );
        if (!res.ok) return;
        const items = (await res.json()) as GitHubApiRepo[];
        const next: RepoMap = {};
        for (const item of items) {
          next[item.full_name] = {
            stars: item.stargazers_count,
            forks: item.forks_count,
            language: item.language,
            updatedAt: item.pushed_at,
          };
        }
        setRepos(next);
        try {
          window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: next }));
        } catch {
          // Ignore storage quota errors
        }
      } catch {
        // Silent graceful fallback to static project metadata
      }
    }

    void load();
    return () => controller.abort();
  }, [username, repos]);

  return repos;
}
