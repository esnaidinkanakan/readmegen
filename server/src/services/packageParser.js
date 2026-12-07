import { HttpError } from '../utils/httpError.js';
import { detectFromDependencies } from './techDetector.js';
import { normalizeRepo } from './githubService.js';

const SCRIPT_STEPS = [
  ['dev', 'Start the development server'],
  ['start', 'Start the application'],
  ['build', 'Build for production'],
  ['test', 'Run the test suite'],
];

function authorName(author) {
  if (!author) return '';
  if (typeof author === 'string') return author.replace(/<.*?>|\(.*?\)/g, '').trim();
  return author.name || '';
}

function authorEmail(author) {
  if (!author) return '';
  if (typeof author === 'string') return author.match(/<(.+?)>/)?.[1] || '';
  return author.email || '';
}

function repositoryUrl(repository) {
  if (!repository) return '';
  return typeof repository === 'string' ? repository : repository.url || '';
}

/** Turns a package.json string into a partial ReadmeGen state. */
export function parsePackageJson(content) {
  let pkg;
  try {
    pkg = JSON.parse(content);
  } catch {
    throw new HttpError(400, 'That does not look like valid JSON.');
  }
  if (!pkg || typeof pkg !== 'object' || Array.isArray(pkg)) {
    throw new HttpError(400, 'package.json must contain a JSON object.');
  }

  const scripts = pkg.scripts || {};
  const deps = { ...pkg.dependencies, ...pkg.devDependencies, ...pkg.peerDependencies };
  const isPublishedLib = !pkg.private && pkg.name && !scripts.dev && !scripts.start;

  const steps = [{ label: 'Install dependencies', command: 'npm install' }];
  SCRIPT_STEPS.forEach(([script, label]) => {
    if (scripts[script]) steps.push({ label, command: script === 'start' || script === 'test' ? `npm ${script}` : `npm run ${script}` });
  });

  const prerequisites = [];
  if (pkg.engines?.node) prerequisites.push(`Node.js ${pkg.engines.node}`);
  else prerequisites.push('Node.js 18 or later');
  if (pkg.engines?.npm) prerequisites.push(`npm ${pkg.engines.npm}`);

  const techStack = ['Node.js', ...detectFromDependencies(deps)];
  if (!techStack.includes('TypeScript')) techStack.push('JavaScript');

  const keywords = Array.isArray(pkg.keywords) ? pkg.keywords : [];

  return {
    project: {
      name: pkg.name ? pkg.name.replace(/^@[^/]+\//, '') : '',
      description: pkg.description || '',
      version: pkg.version || '',
      license: typeof pkg.license === 'string' ? pkg.license : '',
      author: authorName(pkg.author),
      email: authorEmail(pkg.author),
      repo: normalizeRepo(repositoryUrl(pkg.repository)) || '',
      demoUrl: pkg.homepage || '',
    },
    installation: {
      prerequisites,
      steps: isPublishedLib ? [{ label: 'Install the package', command: `npm install ${pkg.name}` }] : steps,
    },
    techStack: [...new Set(techStack)],
    keywords,
  };
}
