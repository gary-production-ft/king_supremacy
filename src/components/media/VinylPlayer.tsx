import { Disc3, Pause, Play } from 'lucide-react';
import { useState, type ReactElement } from 'react';
import { Button } from '@/components/ui/Button';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/cn';

interface VinylPlayerProps {
  readonly title: string;
  readonly era: string | null;
  readonly releaseDate: string | null;
}

/**
 * Interactive vinyl record visual inspection deck.
 * Paired with official Spotify embeds; never downloads or redistributes copyrighted audio.
 */
export function VinylPlayer({ title, era, releaseDate }: VinylPlayerProps): ReactElement {
  const [isSpinning, setIsSpinning] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-center gap-6 border border-[#BFC1C5]/15 bg-[#151515] p-6 sm:flex-row sm:justify-between">
      <div className="flex items-center gap-6">
        <div
          aria-hidden="true"
          className={cn(
            'relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-[#BFC1C5]/25 bg-[#080808]',
            isSpinning && !reducedMotion && 'animate-[spin_5s_linear_infinite]',
          )}
        >
          <div className="h-16 w-16 rounded-full border border-[#BFC1C5]/15" />
          <div className="absolute flex h-8 w-8 items-center justify-center rounded-full border border-[#9E2028] bg-[#151515]">
            <Disc3 className="h-4 w-4 text-[#F2F0EC]" />
          </div>
        </div>

        <div className="space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#BFC1C5]">
            Vinyl Deck {era ? `· ${era}` : ''}
          </p>
          <p className="font-display text-2xl tracking-wide text-[#F2F0EC]">{title}</p>
          {releaseDate ? (
            <p className="font-mono text-xs text-[#BFC1C5]">{releaseDate}</p>
          ) : null}
        </div>
      </div>

      <Button
        variant="secondary"
        onClick={() => {
          setIsSpinning((prev) => !prev);
        }}
        aria-pressed={isSpinning}
      >
        {isSpinning ? (
          <>
            <Pause className="h-3.5 w-3.5 text-[#9E2028]" aria-hidden="true" />
            <span>Disengage Needle</span>
          </>
        ) : (
          <>
            <Play className="h-3.5 w-3.5 text-[#9E2028]" aria-hidden="true" />
            <span>Spin Record</span>
          </>
        )}
      </Button>
    </div>
  );
}
