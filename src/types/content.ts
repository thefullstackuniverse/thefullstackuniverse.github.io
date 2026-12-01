export type VideoCategory = 'react' | 'javascript' | 'tooling';

export type VideoFormat = 'tutorial' | 'short';

export interface VideoItem {
  id: string;
  title: string;
  summary: string;
  category: VideoCategory;
  format: VideoFormat;
  publishedAt: string;
  viewsLabel: string;
  tags: readonly string[];
  featured?: boolean;
  repoUrl?: string;
}

export interface LearningTrack {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  level: string;
  outcomes: readonly string[];
  videoIds: readonly string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  repoSlug: string;
  tagline: string;
  description: string;
  stack: readonly string[];
  highlights: readonly string[];
  repoUrl: string;
  liveUrl?: string;
  status: 'Active' | 'Template' | 'Case Study';
  fallbackStars: number;
  fallbackLanguage: string;
}

export interface CodeSnippetTab {
  id: string;
  filename: string;
  label: string;
  videoId?: string;
  code: string;
}
