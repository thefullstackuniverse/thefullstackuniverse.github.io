import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check, Copy, Play } from 'lucide-react';
import { HERO_CODE_TABS } from '@/data/snippets';
import { cn } from '@/lib/cn';

interface CodePreviewCardProps {
  onWatchVideo: (videoId: string) => void;
}

export function CodePreviewCard({ onWatchVideo }: CodePreviewCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();

  const activeSnippet = HERO_CODE_TABS[activeIndex];
  const lines = activeSnippet.code.split('\n');

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = HERO_CODE_TABS.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % count;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = count - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeSnippet.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be blocked in restricted contexts
    }
  };

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-xl border border-border-strong bg-surface shadow-2xl">
      <div className="flex items-center justify-between border-b border-border-subtle bg-surface-elevated px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-mono text-xs text-text-secondary">
            {activeSnippet.filename}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {activeSnippet.videoId ? (
            <button
              type="button"
              onClick={() => onWatchVideo(activeSnippet.videoId!)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[11px] font-medium text-accent transition-colors hover:bg-accent hover:text-accent-ink"
            >
              <Play className="h-3 w-3 fill-current" aria-hidden="true" />
              Watch Clip
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => void handleCopy()}
            aria-label={`Copy ${activeSnippet.filename} snippet`}
            className="inline-flex cursor-pointer items-center gap-1 rounded border border-border-subtle bg-surface px-2 py-1 font-mono text-[11px] text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" aria-hidden="true" />
                Copy
              </>
            )}
          </button>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Featured code walkthroughs"
        className="flex overflow-x-auto border-b border-border-subtle bg-canvas/60 px-2"
      >
        {HERO_CODE_TABS.map((tab, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={cn(
                'shrink-0 cursor-pointer px-3.5 py-2.5 font-mono text-xs transition-colors',
                isSelected ? 'text-accent' : 'text-text-muted hover:text-text-secondary',
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeSnippet.id}`}
        tabIndex={0}
        className="overflow-x-auto bg-canvas/90 p-4 font-mono text-[12px] leading-6 text-text-secondary"
      >
        <pre className="m-0">
          <code>
            {lines.map((line, lineIdx) => (
              <span key={lineIdx} className="block whitespace-pre">
                <span className="mr-4 inline-block w-5 select-none text-right text-text-muted/60">
                  {lineIdx + 1}
                </span>
                <span className="text-text-primary">{line}</span>
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
