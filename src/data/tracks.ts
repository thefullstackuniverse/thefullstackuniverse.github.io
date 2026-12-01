import type { LearningTrack } from '@/types/content';

export const LEARNING_TRACKS: readonly LearningTrack[] = [
  {
    id: 'modern-react',
    index: '01',
    title: 'Modern React Foundations',
    subtitle: 'Go from Vite project setup to Context API and React 19 hooks with zero fluff.',
    level: 'Beginner -> Intermediate',
    outcomes: [
      'Structure a scalable Vite + React workspace',
      'Master JSX, Props, State, and Context boundaries',
      'Adopt React 19 `use()` cleanly in modern apps',
    ],
    videoIds: ['baR0JDzd32M', 'l6_v2goHUTk', 'riSpMhOsRzc', '_NYEVSsm-68', '97d2ppOd9Fo', 'uav8B0lCSHw'],
  },
  {
    id: 'frontend-interviews',
    index: '02',
    title: 'Frontend & JS Interview Prep',
    subtitle: 'Sharp machine-coding builds and JavaScript core mechanics asked in real interviews.',
    level: 'Interview Ready',
    outcomes: [
      'Build a reusable React pagination component from scratch',
      'Explain deep vs shallow cloning and `structuredClone()`',
      'Spot subtle `??` vs `||`, rest syntax, and array edge cases',
    ],
    videoIds: ['et9DSRYBhKc', 'O58x2uLQOGE', 'YUohLZ6YS1A', 'vRnTMDE16oM', '6KsfgJo-iuI', 'INt7wNBJuAw'],
  },
  {
    id: 'fullstack-tooling',
    index: '03',
    title: 'Vite, Tailwind & TS Backend',
    subtitle: 'Production-grade frontend tooling paired with clean Express + TypeScript architecture.',
    level: 'Full-Stack Workflow',
    outcomes: [
      'Configure Tailwind CSS with Vite cleanly in minutes',
      'Organize Express APIs with TypeScript & Winston logging',
      'Enforce quality gates with ESLint, Prettier, and Jest',
    ],
    videoIds: ['FseHdwokcm8', 'l6_v2goHUTk'],
  },
];
