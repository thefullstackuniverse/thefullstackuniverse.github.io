import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { Button } from '@/components/ui/Button';
import { YouTubeIcon } from '@/components/ui/SocialIcons';
import { CHANNEL_PROFILE } from '@/data/channel';
import { getSubscribeUrl } from '@/lib/youtube';

const NAV_LINKS = [
  { href: '#tutorials', label: 'Tutorials' },
  { href: '#tracks', label: 'Tracks' },
  { href: '#projects', label: 'Projects' },
  { href: '#shorts', label: 'Shorts & Reels' },
  { href: '#contact', label: 'Collaborate' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-canvas/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-md bg-accent px-3 py-2 text-xs font-semibold text-accent-ink shadow-lg"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="inline-flex items-center gap-2.5 text-text-primary">
          <BrandMark size={30} />
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight sm:text-base">
              {CHANNEL_PROFILE.brandName}
            </span>
            <span className="font-mono text-[10px] text-text-muted">{CHANNEL_PROFILE.handle}</span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            href={getSubscribeUrl(CHANNEL_PROFILE.socials.youtube)}
            target="_blank"
            rel="noreferrer"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <YouTubeIcon className="size-3.5" />
            Subscribe
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-md border border-border-subtle bg-surface text-text-primary md:hidden"
          >
            {mobileOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile"
          className="border-t border-border-subtle bg-surface px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-border-subtle pt-3">
            <Button
              href={getSubscribeUrl(CHANNEL_PROFILE.socials.youtube)}
              target="_blank"
              rel="noreferrer"
              size="md"
              className="w-full"
            >
              <YouTubeIcon className="size-4" />
              Subscribe on YouTube
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
