import { ArrowRight, Play } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { GitHubIcon, InstagramIcon, YouTubeIcon } from '@/components/ui/SocialIcons';
import { CHANNEL_PROFILE } from '@/data/channel';
import { CodePreviewCard } from '@/features/hero/CodePreviewCard';
import { getSubscribeUrl } from '@/lib/youtube';

interface HeroSectionProps {
  onWatchVideo: (videoId: string) => void;
}

export function HeroSection({ onWatchVideo }: HeroSectionProps) {
  return (
    <section className="bg-engineering-grid relative border-b border-border-subtle">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone="accent">
                <span
                  className="animate-pulse-subtle h-1.5 w-1.5 rounded-full bg-accent"
                  aria-hidden="true"
                />
                {CHANNEL_PROFILE.handle}
              </Badge>
              <Badge tone="neutral">By {CHANNEL_PROFILE.creatorName}</Badge>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-text-primary sm:text-5xl">
              Full-stack engineering,{' '}
              <span className="text-accent">taught through real code.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {CHANNEL_PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                type="button"
                size="lg"
                onClick={() => onWatchVideo('FseHdwokcm8')}
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Watch Popular Tutorial
              </Button>
              <Button href="#projects" variant="secondary" size="lg">
                Starter Kits
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-text-secondary">
              <a
                href={getSubscribeUrl(CHANNEL_PROFILE.socials.youtube)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
              >
                <YouTubeIcon className="h-4 w-4 text-accent" />
                YouTube Channel
              </a>
              <a
                href={CHANNEL_PROFILE.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
              >
                <InstagramIcon className="h-4 w-4 text-accent" />
                Instagram Reels
              </a>
              <a
                href={CHANNEL_PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
              >
                <GitHubIcon className="h-4 w-4 text-accent" />
                github.com/{CHANNEL_PROFILE.githubUsername}
              </a>
            </div>

            <dl className="grid grid-cols-2 gap-4 border-t border-border-subtle pt-6 sm:grid-cols-3">
              {CHANNEL_PROFILE.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-display text-lg font-semibold text-text-primary sm:text-xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <CodePreviewCard onWatchVideo={onWatchVideo} />
          </div>
        </div>
      </div>
    </section>
  );
}
