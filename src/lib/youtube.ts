export function getYouTubeThumbnailUrl(videoId: string, quality: 'hq' | 'mq' | 'maxres' = 'hq'): string {
  const file = quality === 'maxres' ? 'maxresdefault.jpg' : quality === 'mq' ? 'mqdefault.jpg' : 'hqdefault.jpg';
  return `https://i.ytimg.com/vi/${videoId}/${file}`;
}

export function getYouTubeWatchUrl(videoId: string, format: 'tutorial' | 'short' = 'tutorial'): string {
  if (format === 'short') {
    return `https://www.youtube.com/shorts/${videoId}`;
  }
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
}

export function getSubscribeUrl(channelUrl: string): string {
  return `${channelUrl}?sub_confirmation=1`;
}
