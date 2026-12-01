import { Play } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { getYouTubeThumbnailUrl } from '@/lib/youtube';
import type { VideoItem } from '@/types/content';

interface VideoCardProps {
  video: VideoItem;
  onSelect: (video: VideoItem) => void;
}

export function VideoCard({ video, onSelect }: VideoCardProps) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface transition-colors hover:border-border-strong">
      <button
        type="button"
        onClick={() => onSelect(video)}
        aria-label={`Play ${video.title}`}
        className="relative aspect-video w-full cursor-pointer overflow-hidden bg-surface-elevated text-left"
      >
        <img
          src={getYouTubeThumbnailUrl(video.id, 'hq')}
          alt={video.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-canvas/85 via-canvas/20 to-transparent"
        />
        <span className="absolute top-3 left-3">
          <Badge tone={video.format === 'short' ? 'accent' : 'neutral'}>
            {video.format === 'short' ? 'Short / Reel' : 'Tutorial'}
          </Badge>
        </span>
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 inline-flex size-10 items-center justify-center rounded-full border border-accent/60 bg-canvas/85 text-accent transition-transform duration-200 group-hover:scale-105 group-hover:bg-accent group-hover:text-accent-ink"
        >
          <Play className="ml-0.5 size-4 fill-current" />
        </span>
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] text-text-muted">
            <span>{video.publishedAt}</span>
            <span>{video.viewsLabel}</span>
          </div>
          <h3 className="font-display text-base font-semibold leading-snug text-text-primary transition-colors group-hover:text-accent">
            <button
              type="button"
              onClick={() => onSelect(video)}
              className="cursor-pointer text-left"
            >
              {video.title}
            </button>
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-text-secondary">
            {video.summary}
          </p>
        </div>

        <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-border-subtle pt-3">
          {video.tags.map((tag) => (
            <li key={tag}>
              <Badge tone="outline">{tag}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
