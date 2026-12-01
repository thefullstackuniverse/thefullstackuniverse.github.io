import { Mail } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { GitHubIcon, InstagramIcon, YouTubeIcon } from '@/components/ui/SocialIcons';
import { CHANNEL_PROFILE } from '@/data/channel';
import { getSubscribeUrl } from '@/lib/youtube';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-canvas py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-border-subtle pb-8 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <BrandMark size={32} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-display text-base font-bold text-text-primary">
                {CHANNEL_PROFILE.brandName}
              </p>
              <p className="mt-1 max-w-md text-sm text-text-secondary">
                Practical React, TypeScript &amp; full-stack tutorials by{' '}
                <span className="text-text-primary">{CHANNEL_PROFILE.creatorName}</span>.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={getSubscribeUrl(CHANNEL_PROFILE.socials.youtube)}
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube channel"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-border-subtle bg-surface px-3 font-mono text-xs text-text-secondary transition-colors hover:border-accent/60 hover:text-text-primary"
            >
              <YouTubeIcon className="size-4 text-accent" />
              YouTube
            </a>
            <a
              href={CHANNEL_PROFILE.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram profile"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-border-subtle bg-surface px-3 font-mono text-xs text-text-secondary transition-colors hover:border-accent/60 hover:text-text-primary"
            >
              <InstagramIcon className="size-4 text-accent" />
              Instagram
            </a>
            <a
              href={CHANNEL_PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-border-subtle bg-surface px-3 font-mono text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
            >
              <GitHubIcon className="size-4" />
              GitHub
            </a>
            <a
              href={`mailto:${CHANNEL_PROFILE.contactEmail}`}
              aria-label="Send email"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-border-subtle bg-surface px-3 font-mono text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
            >
              <Mail className="size-4" aria-hidden="true" />
              Email
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 font-mono text-xs text-text-muted sm:flex-row sm:items-center">
          <p>
            &copy; {year} {CHANNEL_PROFILE.brandName} ({CHANNEL_PROFILE.handle})
          </p>
          <p>Built with Vite · React 19 · TypeScript · Tailwind CSS · Yarn</p>
        </div>
      </div>
    </footer>
  );
}
