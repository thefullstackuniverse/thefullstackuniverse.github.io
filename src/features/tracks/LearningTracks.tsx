import { CheckCircle2, Play } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LEARNING_TRACKS } from '@/data/tracks';
import { VIDEOS } from '@/data/videos';
import type { VideoItem } from '@/types/content';

interface LearningTracksProps {
  onSelectVideo: (video: VideoItem) => void;
}

const VIDEO_BY_ID = new Map(VIDEOS.map((video) => [video.id, video]));

export function LearningTracks({ onSelectVideo }: LearningTracksProps) {
  return (
    <Section id="tracks" className="border-y border-border-subtle bg-surface/40">
      <SectionHeading
        index="02"
        eyebrow="Binge-Watch Roadmaps"
        title="Structured Learning Tracks"
        description="Follow a curated sequence instead of random videos—designed to take you from core syntax to interview-ready React and full-stack tooling."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {LEARNING_TRACKS.map((track) => {
          const trackVideos = track.videoIds
            .map((id) => VIDEO_BY_ID.get(id))
            .filter((item): item is VideoItem => item !== undefined);

          return (
            <article
              key={track.id}
              className="flex min-w-0 flex-col rounded-xl border border-border-subtle bg-surface p-6 transition-colors hover:border-border-strong"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-accent">
                  TRACK // {track.index}
                </span>
                <Badge tone="outline">{track.level}</Badge>
              </div>

              <h3 className="font-display text-xl font-bold text-text-primary">{track.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {track.subtitle}
              </p>

              <ul className="mt-5 space-y-2 border-t border-border-subtle pt-4">
                {track.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2 text-xs text-text-secondary">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex-1 space-y-1.5 border-t border-border-subtle pt-4">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Included Lessons ({trackVideos.length})
                </p>
                <ol className="space-y-1.5">
                  {trackVideos.slice(0, 4).map((video, idx) => (
                    <li key={video.id}>
                      <button
                        type="button"
                        onClick={() => onSelectVideo(video)}
                        className="group flex w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-transparent bg-canvas/50 px-3 py-2 text-left text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span className="font-mono text-[10px] text-text-muted">
                            0{idx + 1}
                          </span>
                          <span className="truncate">{video.title}</span>
                        </span>
                        <Play
                          className="h-3 w-3 shrink-0 text-text-muted transition-colors group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
