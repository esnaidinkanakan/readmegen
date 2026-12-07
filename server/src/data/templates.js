/**
 * Starter templates. Each `data` object is a partial ReadmeGen state;
 * the client merges it over an empty workspace.
 */
export const templates = [
  {
    id: 'web-app',
    name: 'Full-stack web app',
    description: 'React frontend with a Node.js API, env vars and screenshots.',
    data: {
      project: {
        name: 'TaskBoard',
        tagline: 'A fast, keyboard-friendly kanban board for small teams.',
        description:
          'TaskBoard helps small teams plan sprints, track work and ship on time. It pairs a responsive React interface with a lightweight Node.js API and real-time updates.',
        version: '1.0.0',
        license: 'MIT',
        repo: 'your-username/taskboard',
      },
      features: [
        'Drag-and-drop boards: Move cards between columns with mouse or keyboard',
        'Real-time sync: Changes appear instantly for every teammate',
        'Labels & filters: Find any task in seconds',
        'Dark mode: Easy on the eyes during late-night releases',
        'Role-based access: Owners, members and guests',
      ],
      techStack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
      installation: {
        includeClone: true,
        prerequisites: ['Node.js 18 or later', 'MongoDB 6 (local or Atlas)'],
        steps: [
          { label: 'Install dependencies', command: 'npm install' },
          { label: 'Copy the environment file', command: 'cp .env.example .env' },
          { label: 'Start the development servers', command: 'npm run dev' },
        ],
        usageNotes: 'Open http://localhost:5173 in your browser and create your first board.',
        usage: 'npm run build\nnpm start',
        usageLang: 'bash',
        envVars: [
          { key: 'PORT', value: '5000', description: 'Port for the API server' },
          { key: 'MONGODB_URI', value: 'mongodb://localhost:27017/taskboard', description: 'MongoDB connection string' },
          { key: 'JWT_SECRET', value: '', description: 'Secret used to sign auth tokens' },
        ],
      },
      screenshots: [{ caption: 'Board view', url: 'https://placehold.co/1200x700/111215/30AFFF?text=Board+view' }],
      badges: { selected: ['license', 'version', 'stars', 'lastCommit'] },
      extras: {
        roadmap: [
          { text: 'Kanban boards', done: true },
          { text: 'Real-time collaboration', done: true },
          { text: 'Calendar view', done: false },
          { text: 'Mobile app', done: false },
        ],
      },
    },
  },
  {
    id: 'cli-tool',
    name: 'CLI tool',
    description: 'Command-line utility with global install and usage examples.',
    data: {
      project: {
        name: 'shipit',
        tagline: 'Zero-config deploys from your terminal.',
        description: 'shipit bundles, uploads and releases your project with a single command. No YAML, no dashboards.',
        version: '0.4.2',
        license: 'MIT',
        repo: 'your-username/shipit',
      },
      features: [
        'One command: `shipit` detects your framework and deploys',
        'Preview URLs: Every branch gets its own link',
        'Rollbacks: Restore any previous release instantly',
      ],
      techStack: ['Node.js', 'TypeScript', 'Vitest'],
      installation: {
        includeClone: false,
        prerequisites: ['Node.js 18 or later'],
        steps: [{ label: 'Install globally', command: 'npm install -g shipit' }],
        usageNotes: 'Run the command from the root of any project:',
        usage: 'shipit            # deploy the current folder\nshipit --preview  # create a preview deployment\nshipit rollback   # restore the previous release',
        usageLang: 'bash',
        envVars: [{ key: 'SHIPIT_TOKEN', value: '', description: 'API token from your account settings' }],
      },
      badges: { selected: ['license', 'version', 'stars'] },
    },
  },
  {
    id: 'npm-library',
    name: 'JavaScript library',
    description: 'npm package with API usage examples and contributing guide.',
    data: {
      project: {
        name: 'tiny-store',
        tagline: 'A 1 KB state container for any framework.',
        description: 'tiny-store is a minimal, framework-agnostic state container with subscriptions, computed values and full TypeScript types.',
        version: '2.1.0',
        license: 'MIT',
        repo: 'your-username/tiny-store',
      },
      features: [
        'Tiny: Under 1 KB minified and gzipped',
        'Typed: First-class TypeScript support',
        'Framework-agnostic: Works with React, Vue, Svelte or plain JS',
      ],
      techStack: ['TypeScript', 'Vite', 'Vitest'],
      installation: {
        includeClone: false,
        prerequisites: [],
        steps: [{ label: 'Install the package', command: 'npm install tiny-store' }],
        usageNotes: '',
        usage: "import { createStore } from 'tiny-store';\n\nconst counter = createStore({ count: 0 });\ncounter.subscribe((state) => console.log(state.count));\ncounter.set((s) => ({ count: s.count + 1 }));",
        usageLang: 'js',
        envVars: [],
      },
      badges: { selected: ['license', 'version', 'prs'] },
    },
  },
  {
    id: 'rest-api',
    name: 'REST API',
    description: 'Backend service with endpoints, database and Docker setup.',
    data: {
      project: {
        name: 'Orders API',
        tagline: 'A production-ready REST API for order management.',
        description: 'Orders API exposes endpoints for products, carts and orders with JWT authentication, validation and PostgreSQL persistence.',
        version: '1.2.0',
        license: 'Apache-2.0',
        repo: 'your-username/orders-api',
      },
      features: [
        'JWT authentication: Secure, stateless sessions',
        'Validation: Every request is checked before it hits the database',
        'Pagination & filtering: On every list endpoint',
        'Docker ready: Spin up the API and database with one command',
      ],
      techStack: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker', 'Jest'],
      installation: {
        includeClone: true,
        prerequisites: ['Node.js 18 or later', 'Docker and Docker Compose'],
        steps: [
          { label: 'Install dependencies', command: 'npm install' },
          { label: 'Start PostgreSQL', command: 'docker compose up -d db' },
          { label: 'Run database migrations', command: 'npx prisma migrate dev' },
          { label: 'Start the API', command: 'npm run dev' },
        ],
        usageNotes: 'The API is served at http://localhost:4000. Example request:',
        usage: 'curl http://localhost:4000/api/products?page=1&limit=20',
        usageLang: 'bash',
        envVars: [
          { key: 'PORT', value: '4000', description: 'HTTP port' },
          { key: 'DATABASE_URL', value: 'postgresql://user:pass@localhost:5432/orders', description: 'PostgreSQL connection string' },
          { key: 'JWT_SECRET', value: '', description: 'Secret used to sign tokens' },
        ],
      },
      badges: { selected: ['license', 'version', 'issues', 'lastCommit'] },
    },
  },
  {
    id: 'blank',
    name: 'Blank',
    description: 'Start from an empty README.',
    data: {},
  },
];
