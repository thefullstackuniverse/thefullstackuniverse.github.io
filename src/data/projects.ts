import type { ProjectItem } from '@/types/content';

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'express-typescript-starter',
    name: 'express-typescript-starter',
    repoSlug: 'thefullstackuniverse/express-typescript-starter',
    tagline: 'Production-ready Express REST API boilerplate in strict TypeScript',
    description:
      'A clean backend foundation featuring structured Winston logging, environment validation via dotenv, Jest coverage testing, and Airbnb TypeScript ESLint + Prettier formatting.',
    stack: ['TypeScript', 'Express 4', 'Winston', 'Jest', 'ESLint'],
    highlights: [
      'Hot-reload development with ts-node-dev and isolated tsconfig build output',
      'Built-in Jest test & coverage scripts ready for CI pipelines',
      'Pre-configured Airbnb TypeScript lint rules and Prettier formatting',
    ],
    repoUrl: 'https://github.com/thefullstackuniverse/express-typescript-starter',
    status: 'Template',
    fallbackStars: 0,
    fallbackLanguage: 'TypeScript',
  },
  {
    id: 'thefullstackuniverse-site',
    name: 'thefullstackuniverse.github.io',
    repoSlug: 'thefullstackuniverse/thefullstackuniverse.github.io',
    tagline: 'Creator engineering hub, video library & growth platform',
    description:
      'Modular React 19 + TypeScript + Tailwind CSS v4 web application uniting Full Stack Universe tutorials, learning tracks, short-form reels, and open-source starter templates.',
    stack: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind CSS v4', 'Yarn'],
    highlights: [
      'Feature-sliced modular architecture with strict TypeScript boundaries',
      'Performance-first YouTube facade modal using native <dialog> top-layer APIs',
      'Automated GitHub Pages deployment via GitHub Actions and Yarn',
    ],
    repoUrl: 'https://github.com/thefullstackuniverse/thefullstackuniverse.github.io',
    liveUrl: 'https://thefullstackuniverse.github.io',
    status: 'Active',
    fallbackStars: 0,
    fallbackLanguage: 'TypeScript',
  },
];
