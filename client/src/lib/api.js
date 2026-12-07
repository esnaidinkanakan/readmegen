import { markdownBlob } from './download.js';

const BASE = import.meta.env.VITE_API_URL || '/api';

/**
 * Static mode (VITE_STATIC=true) is used for GitHub Pages, where no Node
 * server exists. The same server modules run directly in the browser instead.
 */
export const IS_STATIC = import.meta.env.VITE_STATIC === 'true';

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    });
  } catch {
    throw new Error('Cannot reach the ReadmeGen API. Is the server running?');
  }

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      message = (await res.json()).error || message;
    } catch {
      /* non-JSON error body */
    }
    throw new Error(message);
  }
  return res;
}

/* ---------- Server mode: talk to the Express API ---------- */
const serverApi = {
  listTemplates: () => request('/templates').then((r) => r.json()),
  getTemplate: (id) => request(`/templates/${encodeURIComponent(id)}`).then((r) => r.json()),
  importPackage: (content) =>
    request('/import/package', { method: 'POST', body: JSON.stringify({ content }) }).then((r) => r.json()),
  importGithub: (repo) => request(`/import/github?repo=${encodeURIComponent(repo)}`).then((r) => r.json()),
  exportReadme: (markdown, filename = 'README.md') =>
    request('/export', { method: 'POST', body: JSON.stringify({ markdown, filename }) }).then((r) => r.blob()),
};

/* ---------- Static mode: run the server modules in the browser ---------- */
const loadTemplates = () => import('@server/data/templates.js').then((m) => m.templates);

const staticApi = {
  listTemplates: async () => (await loadTemplates()).map(({ id, name, description }) => ({ id, name, description })),
  getTemplate: async (id) => {
    const template = (await loadTemplates()).find((t) => t.id === id);
    if (!template) throw new Error('Template not found.');
    return template;
  },
  importPackage: async (content) => {
    if (!content?.trim()) throw new Error('Paste the contents of a package.json file.');
    const { parsePackageJson } = await import('@server/services/packageParser.js');
    return parsePackageJson(content);
  },
  importGithub: async (input) => {
    const { fetchGithubRepo, normalizeRepo } = await import('@server/services/githubService.js');
    const repo = normalizeRepo(input);
    if (!repo) throw new Error('Use the format owner/repo or a full GitHub URL.');
    return fetchGithubRepo(repo);
  },
  exportReadme: async (markdown) => markdownBlob(markdown.endsWith('\n') ? markdown : `${markdown}\n`),
};

export const api = IS_STATIC ? staticApi : serverApi;
