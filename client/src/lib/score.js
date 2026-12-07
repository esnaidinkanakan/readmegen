import { normalizeRepo } from './markdown/utils.js';

const filled = (v) => Boolean((v ?? '').toString().trim());

/** Simple checklist that rates how complete the README is. */
export function getReadmeScore(data) {
  const checks = [
    { label: 'Project name', ok: filled(data.project.name), tab: 'project' },
    { label: 'Description (40+ chars)', ok: (data.project.description || '').trim().length >= 40, tab: 'project' },
    { label: 'Repository link', ok: Boolean(normalizeRepo(data.project.repo)), tab: 'project' },
    { label: '3+ features', ok: data.features.filter(filled).length >= 3, tab: 'features' },
    { label: 'Tech stack', ok: data.techStack.length > 0, tab: 'stack' },
    { label: 'Install steps', ok: data.installation.steps.some((s) => filled(s.command)), tab: 'install' },
    { label: 'Screenshot', ok: data.screenshots.some((s) => filled(s.url)), tab: 'media' },
    { label: 'License', ok: filled(data.project.license) && data.project.license !== 'None', tab: 'project' },
  ];
  const done = checks.filter((c) => c.ok).length;
  return { checks, done, total: checks.length, percent: Math.round((done / checks.length) * 100) };
}
