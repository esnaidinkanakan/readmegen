/**
 * Maps package names, GitHub topics and GitHub languages to the
 * technology names used by the client's tech catalog.
 */

const DEPENDENCY_MAP = {
  react: 'React',
  'react-router-dom': 'React Router',
  next: 'Next.js',
  vue: 'Vue.js',
  svelte: 'Svelte',
  '@angular/core': 'Angular',
  vite: 'Vite',
  webpack: 'Webpack',
  redux: 'Redux',
  '@reduxjs/toolkit': 'Redux',
  tailwindcss: 'Tailwind CSS',
  bootstrap: 'Bootstrap',
  sass: 'Sass',
  'framer-motion': 'Framer Motion',
  express: 'Express',
  '@nestjs/core': 'NestJS',
  graphql: 'GraphQL',
  'socket.io': 'Socket.IO',
  mongoose: 'MongoDB',
  mongodb: 'MongoDB',
  pg: 'PostgreSQL',
  mysql: 'MySQL',
  mysql2: 'MySQL',
  sqlite3: 'SQLite',
  'better-sqlite3': 'SQLite',
  redis: 'Redis',
  ioredis: 'Redis',
  prisma: 'Prisma',
  '@prisma/client': 'Prisma',
  firebase: 'Firebase',
  '@supabase/supabase-js': 'Supabase',
  typescript: 'TypeScript',
  jest: 'Jest',
  vitest: 'Vitest',
  eslint: 'ESLint',
};

const LANGUAGE_MAP = {
  JavaScript: 'JavaScript',
  TypeScript: 'TypeScript',
  Python: 'Python',
  PHP: 'PHP',
  Java: 'Java',
  Go: 'Go',
  Rust: 'Rust',
  'C#': 'C#',
  Kotlin: 'Kotlin',
  Dart: 'Dart',
  Ruby: 'Ruby',
  HTML: 'HTML5',
  CSS: 'CSS3',
  SCSS: 'Sass',
  Vue: 'Vue.js',
  Svelte: 'Svelte',
  Dockerfile: 'Docker',
};

const TOPIC_MAP = {
  react: 'React', reactjs: 'React', nextjs: 'Next.js', vue: 'Vue.js', vuejs: 'Vue.js',
  angular: 'Angular', svelte: 'Svelte', vite: 'Vite', redux: 'Redux',
  tailwindcss: 'Tailwind CSS', tailwind: 'Tailwind CSS', bootstrap: 'Bootstrap', sass: 'Sass',
  nodejs: 'Node.js', node: 'Node.js', express: 'Express', expressjs: 'Express', nestjs: 'NestJS',
  laravel: 'Laravel', django: 'Django', flask: 'Flask', fastapi: 'FastAPI', 'spring-boot': 'Spring Boot',
  graphql: 'GraphQL', mongodb: 'MongoDB', postgresql: 'PostgreSQL', postgres: 'PostgreSQL',
  mysql: 'MySQL', sqlite: 'SQLite', redis: 'Redis', firebase: 'Firebase', supabase: 'Supabase',
  prisma: 'Prisma', docker: 'Docker', typescript: 'TypeScript', javascript: 'JavaScript',
  python: 'Python', php: 'PHP', flutter: 'Flutter', jest: 'Jest', vitest: 'Vitest',
};

const unique = (list) => [...new Set(list.filter(Boolean))];

export function detectFromDependencies(deps = {}) {
  const names = Object.keys(deps);
  const found = names.map((name) => DEPENDENCY_MAP[name]);
  return unique(found);
}

export function detectFromLanguages(languages = []) {
  return unique(languages.map((lang) => LANGUAGE_MAP[lang]));
}

export function detectFromTopics(topics = []) {
  return unique(topics.map((topic) => TOPIC_MAP[topic.toLowerCase()]));
}
