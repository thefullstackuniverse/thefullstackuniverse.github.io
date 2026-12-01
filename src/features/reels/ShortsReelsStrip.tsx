import { ArrowUpRight, Play } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { InstagramIcon } from '@/components/ui/SocialIcons';
import { CHANNEL_PROFILE } from '@/data/channel';
import { VIDEOS } from '@/data/videos';
import { getYouTubeThumbnailUrl } from '@/lib/youtube';
import type { VideoItem } from '@/types/content';

interface ShortsReelsStripProps {
  onSelectVideo: (video: VideoItem) => void;
}

const SHORTS = VIDEOS.filter((video) => video.format === 'short');

export function ShortsReelsStrip({ onSelectVideo }: ShortsReelsStripProps) {
  return (
    <Section id="shorts" className="bg-surface/35">
      <SectionHeading
        index="04"
        eyebrow="60-Second Engineering Tips"
        title="YouTube Shorts & Instagram Reels"
        description="Bite-sized JavaScript interview checks and React 19 tips cross-posted on YouTube Shorts and Instagram @fullstack.universe."
        action={
          <Button
            href={CHANNEL_PROFILE.socials.instagram}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            size="sm"
          >
            <InstagramIcon className="size-4 text-accent" />
            Follow {CHANNEL_PROFILE.handle}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {SHORTS.map((short) => (
          <button
            key={short.id}
            type="button"
            onClick={() => onSelectVideo(short)}
            aria-label={`Watch short: ${short.title}`}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface text-left transition-colors hover:border-accent/60"
          >
            <div className="relative aspect-[9/12] w-full overflow-hidden bg-canvas">
              <img
                src={getYouTubeThumbnailUrl(short.id, 'hq')}
                alt={short.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover opacity-80 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-100"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/30 to-transparent"
              />
              <span className="absolute top-2.5 left-2.5">
                <Badge tone="accent">Short</Badge>
              </span>
              <span
                aria-hidden="true"
                className="absolute right-2.5 bottom-2.5 inline-flex size-8 items-center justify-center rounded-full bg-accent text-accent-ink shadow-md"
              >
                <Play className="ml-0.5 size-3.5 fill-current" />
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-3">
              <h3 className="line-clamp-2 font-display text-xs font-semibold leading-snug text-text-primary group-hover:text-accent">
                {short.title}
              </h3>
              <p className="mt-2 font-mono text-[10px] text-text-muted">{short.viewsLabel}</p>
            </div>
          </button>
        ))}
      </div>
    </Section>
  );
}
