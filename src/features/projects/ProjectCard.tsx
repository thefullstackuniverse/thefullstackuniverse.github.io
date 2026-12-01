import { ArrowUpRight, GitFork, Star, Terminal } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { GitHubIcon } from '@/components/ui/SocialIcons';
import type { GitHubRepoStats } from '@/hooks/useGitHubRepos';
import type { ProjectItem } from '@/types/content';

interface ProjectCardProps {
  project: ProjectItem;
  liveStats?: GitHubRepoStats;
}

export function ProjectCard({ project, liveStats }: ProjectCardProps) {
  const stars = liveStats?.stars ?? project.fallbackStars;
  const forks = liveStats?.forks ?? 0;
  const language = liveStats?.language ?? project.fallbackLanguage;

  return (
    <article className="flex min-w-0 flex-col justify-between rounded-xl border border-border-subtle bg-surface p-6 transition-colors hover:border-border-strong">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-text-muted">
            <Terminal className="size-4 shrink-0 text-accent" aria-hidden="true" />
            <span className="truncate">{project.repoSlug}</span>
          </div>
          <Badge tone={project.status === 'Active' ? 'accent' : 'neutral'}>
            {project.status}
          </Badge>
        </div>

        <h3 className="mt-4 break-words font-display text-xl font-bold text-text-primary [overflow-wrap:anywhere]">
          {project.name}
        </h3>
        <p className="mt-1 font-mono text-xs text-accent">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">{project.description}</p>

        <ul className="mt-5 space-y-2 border-t border-border-subtle pt-4 text-xs text-text-secondary">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 space-y-4 border-t border-border-subtle pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Badge key={tech} tone="outline">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 font-mono text-xs text-text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
              {language}
            </span>
            <span className="inline-flex items-center gap-1" title="GitHub stars">
              <Star className="size-3.5" aria-hidden="true" />
              {stars}
            </span>
            <span className="inline-flex items-center gap-1" title="GitHub forks">
              <GitFork className="size-3.5" aria-hidden="true" />
              {forks}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {project.liveUrl ? (
              <Button href={project.liveUrl} target="_blank" rel="noreferrer" variant="ghost" size="sm">
                Live
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Button>
            ) : null}
            <Button
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              size="sm"
            >
              <GitHubIcon className="size-3.5" />
              Source
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
