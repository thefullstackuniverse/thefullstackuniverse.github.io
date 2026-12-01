import type { CodeSnippetTab } from '@/types/content';

export const HERO_CODE_TABS: readonly CodeSnippetTab[] = [
  {
    id: 'react19-use',
    filename: 'ProfileShell.tsx',
    label: 'React 19 use()',
    videoId: 'uav8B0lCSHw',
    code: `import { Suspense, use } from 'react';

interface Creator {
  name: string;
  handle: string;
}

function ProfileCard({ dataPromise }: { dataPromise: Promise<Creator> }) {
  const creator = use(dataPromise);

  return (
    <article className="border border-zinc-800 bg-zinc-950 p-4">
      <h3 className="font-semibold text-zinc-100">{creator.name}</h3>
      <p className="font-mono text-xs text-[#FF5C00]">{creator.handle}</p>
    </article>
  );
}

export function ProfileShell({ dataPromise }: { dataPromise: Promise<Creator> }) {
  return (
    <Suspense fallback={<p>Loading profile...</p>}>
      <ProfileCard dataPromise={dataPromise} />
    </Suspense>
  );
}`,
  },
  {
    id: 'express-ts',
    filename: 'src/app.ts',
    label: 'Express + TS',
    code: `import express, { type Request, type Response } from 'express';
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [new winston.transports.Console()],
});

const app = express();
app.use(express.json());

app.get('/health', (_req: Request, res: Response) => {
  logger.info('Health check requested');
  res.status(200).json({ status: 'ok', service: 'fullstack-universe' });
});

export default app;`,
  },
  {
    id: 'pagination',
    filename: 'getVisiblePages.ts',
    label: 'Pagination Logic',
    videoId: 'et9DSRYBhKc',
    code: `export function getVisiblePages(current: number, total: number): number[] {
  const windowSize = 3;
  const half = Math.floor(windowSize / 2);
  const start = Math.max(1, Math.min(current - half, total - windowSize + 1));
  const end = Math.min(total, start + windowSize - 1);

  return Array.from({ length: end - start + 1 }, (_, idx) => start + idx);
}`,
  },
];
