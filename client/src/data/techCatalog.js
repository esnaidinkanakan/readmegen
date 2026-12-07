/**
 * Technology catalog used for the picker and for shields.io badges.
 * color = badge background (hex, no #), logo = simple-icons slug.
 */
export const TECH_CATEGORIES = ['Language', 'Frontend', 'Styling', 'Backend', 'Database', 'Tools'];

export const TECH_CATALOG = [
  // Languages
  { name: 'JavaScript', category: 'Language', color: 'F7DF1E', logo: 'javascript', logoColor: 'black' },
  { name: 'TypeScript', category: 'Language', color: '3178C6', logo: 'typescript' },
  { name: 'Python', category: 'Language', color: '3776AB', logo: 'python' },
  { name: 'PHP', category: 'Language', color: '777BB4', logo: 'php' },
  { name: 'Java', category: 'Language', color: 'ED8B00', logo: 'openjdk' },
  { name: 'Go', category: 'Language', color: '00ADD8', logo: 'go' },
  { name: 'Rust', category: 'Language', color: '000000', logo: 'rust' },
  { name: 'C#', category: 'Language', color: '512BD4', logo: 'dotnet' },
  { name: 'Kotlin', category: 'Language', color: '7F52FF', logo: 'kotlin' },
  { name: 'Dart', category: 'Language', color: '0175C2', logo: 'dart' },
  { name: 'Ruby', category: 'Language', color: 'CC342D', logo: 'ruby' },
  { name: 'HTML5', category: 'Language', color: 'E34F26', logo: 'html5' },
  { name: 'CSS3', category: 'Language', color: '1572B6', logo: 'css' },

  // Frontend
  { name: 'React', category: 'Frontend', color: '20232A', logo: 'react', logoColor: '61DAFB' },
  { name: 'Next.js', category: 'Frontend', color: '000000', logo: 'nextdotjs' },
  { name: 'Vue.js', category: 'Frontend', color: '4FC08D', logo: 'vuedotjs' },
  { name: 'Angular', category: 'Frontend', color: 'DD0031', logo: 'angular' },
  { name: 'Svelte', category: 'Frontend', color: 'FF3E00', logo: 'svelte' },
  { name: 'Vite', category: 'Frontend', color: '646CFF', logo: 'vite' },
  { name: 'Redux', category: 'Frontend', color: '764ABC', logo: 'redux' },
  { name: 'React Router', category: 'Frontend', color: 'CA4245', logo: 'reactrouter' },
  { name: 'Flutter', category: 'Frontend', color: '02569B', logo: 'flutter' },

  // Styling
  { name: 'Tailwind CSS', category: 'Styling', color: '06B6D4', logo: 'tailwindcss' },
  { name: 'Bootstrap', category: 'Styling', color: '7952B3', logo: 'bootstrap' },
  { name: 'Sass', category: 'Styling', color: 'CC6699', logo: 'sass' },
  { name: 'Framer Motion', category: 'Styling', color: '0055FF', logo: 'framer' },

  // Backend
  { name: 'Node.js', category: 'Backend', color: '339933', logo: 'nodedotjs' },
  { name: 'Express', category: 'Backend', color: '000000', logo: 'express' },
  { name: 'NestJS', category: 'Backend', color: 'E0234E', logo: 'nestjs' },
  { name: 'Laravel', category: 'Backend', color: 'FF2D20', logo: 'laravel' },
  { name: 'Django', category: 'Backend', color: '092E20', logo: 'django' },
  { name: 'Flask', category: 'Backend', color: '000000', logo: 'flask' },
  { name: 'FastAPI', category: 'Backend', color: '009688', logo: 'fastapi' },
  { name: 'Spring Boot', category: 'Backend', color: '6DB33F', logo: 'springboot' },
  { name: 'GraphQL', category: 'Backend', color: 'E10098', logo: 'graphql' },
  { name: 'Socket.IO', category: 'Backend', color: '010101', logo: 'socketdotio' },

  // Database
  { name: 'MongoDB', category: 'Database', color: '47A248', logo: 'mongodb' },
  { name: 'PostgreSQL', category: 'Database', color: '4169E1', logo: 'postgresql' },
  { name: 'MySQL', category: 'Database', color: '4479A1', logo: 'mysql' },
  { name: 'SQLite', category: 'Database', color: '003B57', logo: 'sqlite' },
  { name: 'Redis', category: 'Database', color: 'DC382D', logo: 'redis' },
  { name: 'Firebase', category: 'Database', color: 'FFCA28', logo: 'firebase', logoColor: 'black' },
  { name: 'Supabase', category: 'Database', color: '3FCF8E', logo: 'supabase' },
  { name: 'Prisma', category: 'Database', color: '2D3748', logo: 'prisma' },

  // Tools
  { name: 'Docker', category: 'Tools', color: '2496ED', logo: 'docker' },
  { name: 'Git', category: 'Tools', color: 'F05032', logo: 'git' },
  { name: 'GitHub Actions', category: 'Tools', color: '2088FF', logo: 'githubactions' },
  { name: 'Vercel', category: 'Tools', color: '000000', logo: 'vercel' },
  { name: 'Netlify', category: 'Tools', color: '00C7B7', logo: 'netlify' },
  { name: 'Jest', category: 'Tools', color: 'C21325', logo: 'jest' },
  { name: 'Vitest', category: 'Tools', color: '6E9F18', logo: 'vitest' },
  { name: 'ESLint', category: 'Tools', color: '4B32C3', logo: 'eslint' },
  { name: 'Webpack', category: 'Tools', color: '8DD6F9', logo: 'webpack', logoColor: 'black' },
  { name: 'npm', category: 'Tools', color: 'CB3837', logo: 'npm' },
];

const byName = new Map(TECH_CATALOG.map((t) => [t.name.toLowerCase(), t]));

/** Returns the catalog entry, or a neutral fallback for custom technologies. */
export function findTech(name) {
  return byName.get(String(name).toLowerCase()) || { name, category: 'Other', color: '30363D', logo: '' };
}
