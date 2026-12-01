import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { YouTubeIcon } from '@/components/ui/SocialIcons';
import { CHANNEL_PROFILE } from '@/data/channel';
import { VIDEOS } from '@/data/videos';
import { VideoCard } from '@/features/videos/VideoCard';
import { cn } from '@/lib/cn';
import { getSubscribeUrl } from '@/lib/youtube';
import type { VideoCategory, VideoItem } from '@/types/content';

type FilterValue = 'all' | VideoCategory;

const FILTER_OPTIONS: ReadonlyArray<{ value: FilterValue; label: string }> = [
  { value: 'all', label: 'All Uploads' },
  { value: 'react', label: 'React & Hooks' },
  { value: 'javascript', label: 'JS & Interviews' },
  { value: 'tooling', label: 'Vite & Tooling' },
];

interface VideoLibraryProps {
  onSelectVideo: (video: VideoItem) => void;
}

export function VideoLibrary({ onSelectVideo }: VideoLibraryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [query, setQuery] = useState('');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const filteredVideos = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return VIDEOS.filter((video) => {
      const matchesCategory = activeFilter === 'all' || video.category === activeFilter;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return (
        video.title.toLowerCase().includes(normalizedQuery) ||
        video.summary.toLowerCase().includes(normalizedQuery) ||
        video.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [activeFilter, query]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = FILTER_OPTIONS.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % count;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = count - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const option = FILTER_OPTIONS[nextIndex];
      setActiveFilter(option.value);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <Section id="tutorials">
      <SectionHeading
        index="01"
        eyebrow="YouTube Library"
        title="Tutorials & interview walkthroughs"
        description="Real videos published on @fullstack.universe. Filter by topic, preview directly in-page, or jump straight to YouTube."
        action={
          <Button
            href={getSubscribeUrl(CHANNEL_PROFILE.socials.youtube)}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            size="sm"
          >
            <YouTubeIcon className="size-4 text-accent" />
            All 21+ Videos on YouTube
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Button>
        }
      />

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter tutorials by topic"
          className="flex overflow-x-auto border-b border-border-subtle"
        >
          {FILTER_OPTIONS.map((option, idx) => {
            const isSelected = activeFilter === option.value;
            return (
              <button
                key={option.value}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveFilter(option.value)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={cn(
                  'shrink-0 cursor-pointer px-4 py-2.5 text-sm font-medium transition-colors',
                  isSelected
                    ? 'text-accent'
                    : 'text-text-secondary hover:text-text-primary',
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <label htmlFor="video-search" className="visually-hidden">
            Search tutorials
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted"
            aria-hidden="true"
          />
          <input
            id="video-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search React, Vite, JS..."
            className="h-10 w-full rounded-md border border-border-subtle bg-surface pr-3 pl-9 text-sm text-text-primary placeholder:text-text-muted focus:border-accent"
          />
        </div>
      </div>

      {filteredVideos.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border-strong bg-surface p-10 text-center">
          <p className="font-display text-base font-semibold text-text-primary">
            No matching tutorials found
          </p>
          <p className="mt-1 text-sm text-text-secondary">
            Try clearing your search or request this topic in the section below.
          </p>
          <div className="mt-4">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                setActiveFilter('all');
                setQuery('');
              }}
            >
              Reset Filters
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredVideos.map((video) => (
            <VideoCard key={video.id} video={video} onSelect={onSelectVideo} />
          ))}
        </div>
      )}
    </Section>
  );
}
