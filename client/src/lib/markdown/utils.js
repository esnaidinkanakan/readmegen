export const clean = (value) => (value ?? '').toString().trim();

/** Accepts "owner/repo" or any GitHub URL and returns "owner/repo". */
export function normalizeRepo(input) {
  const cleaned = clean(input)
    .replace(/^git\+/, '')
    .replace(/^(https?:\/\/)?(www\.)?github\.com\//i, '')
    .replace(/^git@github\.com:/i, '')
    .replace(/\.git$/i, '')
    .replace(/\/+$/, '');
  const match = cleaned.match(/^([\w.-]+)\/([\w.-]+)/);
  return match ? `${match[1]}/${match[2]}` : '';
}

export const repoUrl = (repo) => (repo ? `https://github.com/${repo}` : '');

/** GitHub-compatible heading anchor. */
export function slugify(text) {
  return clean(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');
}

export const escapeHtml = (value) =>
  clean(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const escapeCell = (value) => clean(value).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');

export const indent = (text, spaces = 3) =>
  text
    .split('\n')
    .map((line) => (line ? ' '.repeat(spaces) + line : line))
    .join('\n');

export const codeBlock = (code, lang = '') => `\`\`\`${lang}\n${code.replace(/\s+$/, '')}\n\`\`\``;
