import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Play, Send } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GitHubIcon, InstagramIcon } from '@/components/ui/SocialIcons';
import { CHANNEL_PROFILE } from '@/data/channel';
import { cn } from '@/lib/cn';
import { getSubscribeUrl } from '@/lib/youtube';

const TOPIC_STACKS = ['React 19', 'TypeScript', 'Node & Express', 'Vite & Tailwind', 'JS Interviews'] as const;

export function CreatorGrowthSection() {
  const [selectedStack, setSelectedStack] = useState<string>(TOPIC_STACKS[0]);
  const [topicTitle, setTopicTitle] = useState('');
  const [topicNotes, setTopicNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const buildPayload = () => {
    const cleanTitle = topicTitle.trim() || `Tutorial request: ${selectedStack}`;
    const bodyLines = [
      `Stack / Track: ${selectedStack}`,
      `Requested Topic: ${cleanTitle}`,
      topicNotes.trim() ? `Details: ${topicNotes.trim()}` : '',
      'Submitted via Full Stack Universe (thefullstackuniverse.github.io)',
    ].filter(Boolean);

    return {
      title: `[Topic Request] [${selectedStack}] ${cleanTitle}`,
      body: bodyLines.join('\n\n'),
    };
  };

  const handleOpenGitHubIssue = (e: FormEvent) => {
    e.preventDefault();
    const { title, body } = buildPayload();
    const url = new URL(`${CHANNEL_PROFILE.socials.githubRepo}/issues/new`);
    url.searchParams.set('title', title);
    url.searchParams.set('body', body);
    window.open(url.toString(), '_blank', 'noopener,noreferrer');
  };

  const handleCopyPrompt = async () => {
    const { title, body } = buildPayload();
    try {
      await navigator.clipboard.writeText(`${title}\n\n${body}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const mailtoTopicHref = (() => {
    const { title, body } = buildPayload();
    return `mailto:${CHANNEL_PROFILE.contactEmail}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  })();

  return (
    <Section id="contact">
      <SectionHeading
        index="05"
        eyebrow="Creator Growth & Community"
        title="Request a Tutorial or Collaborate"
        description="Stuck on a real-world React, TypeScript, or backend pattern? Suggest the next Full Stack Universe video or reach out for partnerships."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleOpenGitHubIssue}
          className="min-w-0 rounded-xl border border-border-subtle bg-surface p-6 lg:col-span-7"
        >
          <div className="mb-5 flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-text-primary">
              Suggest Next Video Topic
            </h3>
            <Badge tone="accent">Community Driven</Badge>
          </div>

          <fieldset className="mb-4">
            <legend className="mb-2 block font-mono text-xs uppercase tracking-wider text-text-muted">
              1. Pick a Stack
            </legend>
            <div className="flex flex-wrap gap-2">
              {TOPIC_STACKS.map((stack) => {
                const active = selectedStack === stack;
                return (
                  <button
                    key={stack}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedStack(stack)}
                    className={cn(
                      'cursor-pointer rounded-md border px-3 py-1.5 font-mono text-xs transition-colors',
                      active
                        ? 'border-accent bg-accent text-accent-ink font-semibold'
                        : 'border-border-subtle bg-canvas text-text-secondary hover:border-border-strong hover:text-text-primary',
                    )}
                  >
                    {stack}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="topic-title"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-text-muted"
              >
                2. Topic or Problem Statement
              </label>
              <input
                id="topic-title"
                type="text"
                required
                value={topicTitle}
                onChange={(e) => setTopicTitle(e.target.value)}
                placeholder="e.g. JWT Refresh Token Rotation in Express + TypeScript"
                className="min-h-10 w-full rounded-md border border-border-subtle bg-canvas px-3.5 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent"
              />
            </div>

            <div>
              <label
                htmlFor="topic-notes"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-text-muted"
              >
                3. Specific Edge Cases (Optional)
              </label>
              <textarea
                id="topic-notes"
                rows={3}
                value={topicNotes}
                onChange={(e) => setTopicNotes(e.target.value)}
                placeholder="Mention what you've tried or whether you want a long-form build vs a 60s Short."
                className="w-full rounded-md border border-border-subtle bg-canvas px-3.5 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5">
            <Button type="submit" size="md">
              <GitHubIcon className="h-4 w-4" />
              Submit via GitHub Issue
            </Button>

            <Button href={mailtoTopicHref} variant="secondary" size="md">
              <Send className="h-4 w-4 text-accent" aria-hidden="true" />
              Send via Email
            </Button>

            <button
              type="button"
              onClick={() => void handleCopyPrompt()}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-md border border-border-subtle bg-canvas px-3.5 py-2 font-mono text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Request
                </>
              )}
            </button>
          </div>
        </form>

        <aside className="flex min-w-0 flex-col justify-between rounded-xl border border-border-strong bg-surface-elevated/60 p-6 lg:col-span-5">
          <div className="space-y-4">
            <Badge tone="neutral">Creator Partnerships &amp; Engineering</Badge>
            <h3 className="font-display text-xl font-bold text-text-primary">
              Grow With Full Stack Universe
            </h3>
            <p className="text-sm leading-relaxed text-text-secondary">
              Available for developer-tool spotlights, technical content collaborations, and
              full-stack React / TypeScript product engineering.
            </p>

            <ul className="space-y-2.5 border-t border-border-subtle pt-4 text-sm text-text-secondary">
              <li className="flex items-center justify-between gap-2">
                <span>Direct Email</span>
                <a
                  href={`mailto:${CHANNEL_PROFILE.contactEmail}`}
                  className="break-all font-mono text-xs text-accent hover:underline"
                >
                  {CHANNEL_PROFILE.contactEmail}
                </a>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>Instagram DMs</span>
                <a
                  href={CHANNEL_PROFILE.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-text-primary hover:text-accent"
                >
                  {CHANNEL_PROFILE.handle}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>GitHub</span>
                <a
                  href={CHANNEL_PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-text-primary hover:text-accent"
                >
                  @{CHANNEL_PROFILE.githubUsername}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="mt-6 grid gap-2.5 border-t border-border-subtle pt-5 sm:grid-cols-2">
            <Button
              href={getSubscribeUrl(CHANNEL_PROFILE.socials.youtube)}
              target="_blank"
              rel="noreferrer"
              className="w-full"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Subscribe
            </Button>
            <Button
              href={CHANNEL_PROFILE.socials.instagram}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              className="w-full"
            >
              <InstagramIcon className="h-4 w-4 text-accent" />
              Follow IG
            </Button>
          </div>
        </aside>
      </div>
    </Section>
  );
}
