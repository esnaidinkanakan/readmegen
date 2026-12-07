import { HttpError } from '../utils/httpError.js';
import { detectFromLanguages, detectFromTopics } from './techDetector.js';

const API = 'https://api.github.com';

/** Accepts "owner/repo", "https://github.com/owner/repo(.git)" or "git+https://..." */
export function normalizeRepo(input) {
  if (!input || typeof input !== 'string') return '';
  const cleaned = input
    .trim()
    .replace(/^git\+/, '')
    .replace(/^github:/, '')
    .replace(/^(https?:\/\/)?(www\.)?github\.com\//i, '')
    .replace(/^git@github\.com:/i, '')
    .replace(/\.git$/i, '')
    .replace(/\/+$/, '');
  const match = cleaned.match(/^([\w.-]+)\/([\w.-]+)/);
  return match ? `${match[1]}/${match[2]}` : '';
}

async function githubGet(path) {
  const headers = { Accept: 'application/vnd.github+json' };

  // On the server (Node) send a User-Agent and the optional token.
  // In the browser (GitHub Pages static mode) these are skipped.
  const isNode = typeof process !== 'undefined' && Boolean(process.versions?.node);
  if (isNode) {
    headers['User-Agent'] = 'ReadmeGen';
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  let res;
  try {
    res = await fetch(`${API}${path}`, { headers, signal: AbortSignal.timeout(8000) });
  } catch {
    throw new HttpError(502, 'Could not reach GitHub. Check your connection and try again.');
  }

  if (res.status === 404) throw new HttpError(404, 'Repository not found, or it is private.');
  if (res.status === 403 || res.status === 429) {
    throw new HttpError(429, 'GitHub rate limit reached. Add a GITHUB_TOKEN to server/.env or try again later.');
  }
  if (!res.ok) throw new HttpError(502, `GitHub responded with status ${res.status}.`);
  return res.json();
}

export async function fetchGithubRepo(repo) {
  const [info, languages] = await Promise.all([
    githubGet(`/repos/${repo}`),
    githubGet(`/repos/${repo}/languages`).catch(() => ({})),
  ]);

  const topLanguages = Object.entries(languages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name]) => name);

  const license = info.license?.spdx_id && info.license.spdx_id !== 'NOASSERTION' ? info.license.spdx_id : '';

  return {
    project: {
      name: info.name || '',
      description: info.description || '',
      repo: info.full_name || repo,
      demoUrl: info.homepage || '',
      license,
      author: info.owner?.login || '',
      authorUrl: info.owner?.html_url || '',
    },
    techStack: [...new Set([...detectFromLanguages(topLanguages), ...detectFromTopics(info.topics || [])])],
    meta: {
      stars: info.stargazers_count,
      forks: info.forks_count,
      defaultBranch: info.default_branch,
    },
  };
}
