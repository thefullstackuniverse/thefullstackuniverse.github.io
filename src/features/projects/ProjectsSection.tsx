import { ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GitHubIcon } from '@/components/ui/SocialIcons';
import { CHANNEL_PROFILE } from '@/data/channel';
import { PROJECTS } from '@/data/projects';
import { ProjectCard } from '@/features/projects/ProjectCard';
import { useGitHubRepos } from '@/hooks/useGitHubRepos';

export function ProjectsSection() {
  const liveRepos = useGitHubRepos(CHANNEL_PROFILE.githubUsername);

  return (
    <Section id="projects">
      <SectionHeading
        index="03"
        eyebrow="Open Source & Starter Kits"
        title="Code you can clone and ship with"
        description="Every template and repository maintained under github.com/thefullstackuniverse—built with strict TypeScript, clean linting, and real-world folder structure."
        action={
          <Button
            href={CHANNEL_PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            size="sm"
          >
            <GitHubIcon className="size-4" />
            github.com/{CHANNEL_PROFILE.githubUsername}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Button>
        }
      />

      <div className="grid gap-6 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            liveStats={liveRepos[project.repoSlug]}
          />
        ))}
      </div>
    </Section>
  );
}
