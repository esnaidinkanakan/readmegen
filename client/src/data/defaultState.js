import { SECTION_IDS } from './sections.js';

const DISABLED_BY_DEFAULT = new Set(['roadmap', 'acknowledgments']);

const defaultSections = () => SECTION_IDS.map((id) => ({ id, enabled: !DISABLED_BY_DEFAULT.has(id) }));

/** An empty workspace — used by Reset and as the base for templates. */
export function createEmptyState() {
  return {
    project: {
      name: '',
      tagline: '',
      description: '',
      logo: '',
      demoUrl: '',
      repo: '',
      version: '',
      license: 'MIT',
      author: '',
      authorUrl: '',
      email: '',
    },
    installation: {
      includeClone: true,
      prerequisites: [],
      steps: [],
      usageNotes: '',
      usage: '',
      usageLang: 'bash',
      envVars: [],
    },
    features: [],
    techStack: [],
    screenshots: [],
    badges: {
      selected: ['license', 'version'],
      style: 'flat',
      tech: false,
      custom: [],
    },
    extras: {
      contributingText: '',
      roadmap: [],
      acknowledgments: [],
    },
    sections: defaultSections(),
    options: {
      toc: true,
      emoji: false,
      centerHeader: true,
      techStyle: 'badges',
      screenshotLayout: 'stack',
    },
  };
}

/** First-run sample so the preview is never blank. */
export function createSampleState() {
  const state = createEmptyState();
  return {
    ...state,
    project: {
      ...state.project,
      name: 'ReadmeGen',
      tagline: 'Professional README files, generated in minutes.',
      description:
        'ReadmeGen turns a few form fields into a clean, well-structured README.md. Fill in your project details, pick your tech stack, add screenshots and badges, and watch the Markdown update live.',
      repo: 'your-username/readmegen',
      version: '1.0.0',
      license: 'MIT',
      author: 'Your Name',
      authorUrl: 'https://github.com/your-username',
    },
    installation: {
      ...state.installation,
      prerequisites: ['Node.js 18 or later', 'npm 9 or later'],
      steps: [
        { label: 'Install dependencies', command: 'npm run install:all' },
        { label: 'Start the client and API together', command: 'npm run dev' },
      ],
      usageNotes: 'Open http://localhost:5173, fill in the editor and export your README.',
      usage: 'npm run build\nnpm start',
      envVars: [{ key: 'PORT', value: '5000', description: 'Port for the Express API' }],
    },
    features: [
      'Live preview: See rendered Markdown as you type',
      'Smart badges: shields.io badges for license, version, stars and your tech stack',
      'Import: Prefill from a package.json or a public GitHub repository',
      'Templates: Start from web app, CLI, library or API presets',
      'One-click export: Download a ready-to-commit README.md',
    ],
    techStack: ['React', 'Vite', 'JavaScript', 'Node.js', 'Express'],
    badges: { ...state.badges, selected: ['license', 'version', 'stars', 'lastCommit'] },
  };
}

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

export function deepMerge(base, override) {
  if (!isPlainObject(base) || !isPlainObject(override)) {
    return override === undefined ? base : override;
  }
  const out = { ...base };
  Object.keys(override).forEach((key) => {
    out[key] = deepMerge(base[key], override[key]);
  });
  return out;
}

/** Ensures saved/imported state has every key and every known section. */
export function normalizeState(partial) {
  const merged = deepMerge(createEmptyState(), partial || {});
  const saved = Array.isArray(merged.sections) ? merged.sections : [];
  const known = saved.filter((s) => SECTION_IDS.includes(s?.id));
  const missing = SECTION_IDS.filter((id) => !known.some((s) => s.id === id)).map((id) => ({
    id,
    enabled: !DISABLED_BY_DEFAULT.has(id),
  }));
  merged.sections = [...known, ...missing];
  return merged;
}
