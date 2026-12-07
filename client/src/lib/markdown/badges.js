import { findTech } from '../../data/techCatalog.js';
import { clean, normalizeRepo, repoUrl, escapeHtml } from './utils.js';

const SHIELDS = 'https://img.shields.io';

// shields.io static badge escaping: "-" → "--", "_" → "__", then URL-encode.
const enc = (value) => encodeURIComponent(clean(value).replace(/-/g, '--').replace(/_/g, '__'));
const hex = (value, fallback) => clean(value).replace(/^#/, '') || fallback;

function query(params) {
  const entries = Object.entries(params).filter(([, v]) => v);
  return entries.length ? `?${entries.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&')}` : '';
}

export function staticBadge(label, message, color, opts = {}) {
  const path = label ? `${enc(label)}-${enc(message)}-${hex(color, 'blue')}` : `${enc(message)}-${hex(color, 'blue')}`;
  return `${SHIELDS}/badge/${path}${query({ style: opts.style, logo: opts.logo, logoColor: opts.logoColor })}`;
}

export function techBadge(name, style = 'for-the-badge') {
  const tech = findTech(name);
  return {
    alt: tech.name,
    src: staticBadge('', tech.name, tech.color, { style, logo: tech.logo, logoColor: tech.logoColor || 'white' }),
    href: '',
  };
}

/** Builds the list of header badges from state. */
export function buildBadges(data) {
  const { project, badges, techStack } = data;
  const repo = normalizeRepo(project.repo);
  const url = repoUrl(repo);
  const style = badges.style || 'flat';
  const s = query({ style });
  const out = [];

  const builders = {
    license: () =>
      clean(project.license) && project.license !== 'None'
        ? { alt: 'License', src: staticBadge('license', project.license, 'blue', { style }), href: repo ? `${url}/blob/main/LICENSE` : '' }
        : null,
    version: () =>
      clean(project.version)
        ? { alt: 'Version', src: staticBadge('version', project.version, '0A7BBB', { style }), href: repo ? `${url}/releases` : '' }
        : null,
    prs: () => ({ alt: 'PRs welcome', src: staticBadge('PRs', 'welcome', 'brightgreen', { style }), href: repo ? `${url}/pulls` : '' }),
    stars: () => repo && { alt: 'GitHub stars', src: `${SHIELDS}/github/stars/${repo}${s}`, href: `${url}/stargazers` },
    forks: () => repo && { alt: 'GitHub forks', src: `${SHIELDS}/github/forks/${repo}${s}`, href: `${url}/network/members` },
    issues: () => repo && { alt: 'GitHub issues', src: `${SHIELDS}/github/issues/${repo}${s}`, href: `${url}/issues` },
    lastCommit: () => repo && { alt: 'Last commit', src: `${SHIELDS}/github/last-commit/${repo}${s}`, href: `${url}/commits` },
    contributors: () => repo && { alt: 'Contributors', src: `${SHIELDS}/github/contributors/${repo}${s}`, href: `${url}/graphs/contributors` },
    repoSize: () => repo && { alt: 'Repo size', src: `${SHIELDS}/github/repo-size/${repo}${s}`, href: url },
  };

  (badges.selected || []).forEach((id) => {
    const badge = builders[id]?.();
    if (badge) out.push(badge);
  });

  (badges.custom || []).forEach((b) => {
    if (!clean(b.message) && !clean(b.label)) return;
    out.push({
      alt: clean(b.label) || clean(b.message),
      src: staticBadge(clean(b.label), clean(b.message) || clean(b.label), b.color || 'blue', { style }),
      href: clean(b.link),
    });
  });

  if (badges.tech) techStack.forEach((name) => out.push(techBadge(name, style)));

  return out;
}

export const badgeMarkdown = ({ alt, src, href }) => (href ? `[![${alt}](${src})](${href})` : `![${alt}](${src})`);

export const badgeHtml = ({ alt, src, href }) => {
  const img = `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" />`;
  return href ? `<a href="${escapeHtml(href)}">${img}</a>` : img;
};
