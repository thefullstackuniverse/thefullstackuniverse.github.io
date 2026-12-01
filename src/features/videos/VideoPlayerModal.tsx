import { ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DialogModal } from '@/components/ui/DialogModal';
import { YouTubeIcon } from '@/components/ui/SocialIcons';
import { CHANNEL_PROFILE } from '@/data/channel';
import { getSubscribeUrl, getYouTubeEmbedUrl, getYouTubeWatchUrl } from '@/lib/youtube';
import type { VideoItem } from '@/types/content';

interface VideoPlayerModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  return (
    <DialogModal
      isOpen={video !== null}
      onClose={onClose}
      title={video?.title ?? ''}
      subtitle={video ? `${video.publishedAt} · ${video.viewsLabel}` : undefined}
    >
      {video ? (
        <div className="space-y-4">
          <div className="aspect-video w-full overflow-hidden rounded-lg border border-border-subtle bg-canvas">
            <iframe
              src={getYouTubeEmbedUrl(video.id)}
              title={`YouTube player: ${video.title}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>

          <p className="text-sm leading-relaxed text-text-secondary">{video.summary}</p>

          <div className="flex flex-col gap-3 border-t border-border-subtle pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {video.tags.map((tag) => (
                <Badge key={tag} tone="outline">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                href={getYouTubeWatchUrl(video.id, video.format)}
                target="_blank"
                rel="noreferrer"
                variant="secondary"
                size="sm"
              >
                Open on YouTube
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </Button>
              <Button
                href={getSubscribeUrl(CHANNEL_PROFILE.socials.youtube)}
                target="_blank"
                rel="noreferrer"
                size="sm"
              >
                <YouTubeIcon className="size-4" />
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </DialogModal>
  );
}
