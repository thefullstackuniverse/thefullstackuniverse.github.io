import { useMemo, useState } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { VIDEOS } from '@/data/videos';
import { CreatorGrowthSection } from '@/features/growth/CreatorGrowthSection';
import { HeroSection } from '@/features/hero/HeroSection';
import { ProjectsSection } from '@/features/projects/ProjectsSection';
import { ShortsReelsStrip } from '@/features/reels/ShortsReelsStrip';
import { LearningTracks } from '@/features/tracks/LearningTracks';
import { VideoLibrary } from '@/features/videos/VideoLibrary';
import { VideoPlayerModal } from '@/features/videos/VideoPlayerModal';
import type { VideoItem } from '@/types/content';

export function App() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const videoById = useMemo(() => new Map(VIDEOS.map((item) => [item.id, item])), []);

  const handleWatchVideoById = (videoId: string) => {
    const match = videoById.get(videoId);
    if (match) {
      setActiveVideo(match);
    }
  };

  return (
    <div id="top" className="flex min-h-dvh flex-col bg-canvas text-text-primary">
      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <HeroSection onWatchVideo={handleWatchVideoById} />
        <VideoLibrary onSelectVideo={setActiveVideo} />
        <LearningTracks onSelectVideo={setActiveVideo} />
        <ProjectsSection />
        <ShortsReelsStrip onSelectVideo={setActiveVideo} />
        <CreatorGrowthSection />
      </main>

      <Footer />

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
