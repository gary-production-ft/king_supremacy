import { ExternalLink, Play } from 'lucide-react';
import { useState, type ReactElement } from 'react';
import { MediaFrame } from '@/components/media/MediaFrame';
import { cn } from '@/lib/cn';
import { buildSpotifyEmbed, buildYouTubeEmbed } from '@/lib/embedValidator';
import type { MediaItem, SpotifyResourceType } from '@/types/content';

type EmbedFrameProps =
  | {
      readonly platform: 'spotify';
      readonly resourceType: SpotifyResourceType;
      readonly id: string;
      readonly title: string;
      readonly className?: string;
    }
  | {
      readonly platform: 'youtube';
      readonly id: string;
      readonly title: string;
      readonly thumbnail?: MediaItem;
      readonly className?: string;
    };

export function EmbedFrame(props: EmbedFrameProps): ReactElement {
  const [isYouTubeLoaded, setIsYouTubeLoaded] = useState(false);

  if (props.platform === 'spotify') {
    const validated = buildSpotifyEmbed(props.resourceType, props.id);
    if (!validated.ok || validated.platform !== 'spotify') {
      return (
        <div
          role="status"
          className={cn(
            'border border-[#BFC1C5]/20 bg-[#151515] p-6 font-mono text-xs text-[#BFC1C5]',
            props.className,
          )}
        >
          Spotify embed unavailable: invalid resource identifier.
        </div>
      );
    }

    const heightClass =
      props.resourceType === 'track' || props.resourceType === 'artist'
        ? 'h-[152px]'
        : 'h-[352px]';

    return (
      <div className={cn('space-y-2', props.className)}>
        <div
          className={cn(
            'w-full overflow-hidden rounded-xl border border-[#BFC1C5]/15 bg-[#151515]',
            heightClass,
          )}
        >
          <iframe
            title={props.title}
            src={validated.embedUrl}
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="block h-full w-full border-0"
          />
        </div>
        <div className="flex justify-end">
          <a
            href={validated.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#BFC1C5] transition-colors hover:text-[#F2F0EC]"
          >
            <span>Open on Spotify</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  const validated = buildYouTubeEmbed(props.id);
  if (!validated.ok || validated.platform !== 'youtube') {
    return (
      <div
        role="status"
        className={cn(
          'border border-[#BFC1C5]/20 bg-[#151515] p-6 font-mono text-xs text-[#BFC1C5]',
          props.className,
        )}
      >
        Video embed unavailable: invalid YouTube identifier.
      </div>
    );
  }

  return (
    <div className={cn('space-y-2.5', props.className)}>
      <div className="relative aspect-video w-full overflow-hidden border border-[#BFC1C5]/15 bg-[#151515]">
        {isYouTubeLoaded ? (
          <iframe
            title={props.title}
            src={validated.embedUrl}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setIsYouTubeLoaded(true);
            }}
            aria-label={`Load YouTube video: ${props.title}`}
            className="group relative flex h-full w-full items-center justify-center bg-[#080808] text-left cursor-pointer"
          >
            {props.thumbnail ? (
              <MediaFrame
                media={props.thumbnail}
                className="absolute inset-0 h-full w-full opacity-75 transition-opacity duration-300 group-hover:opacity-90"
              />
            ) : null}
            <div className="relative z-[30] flex flex-col items-center gap-3 px-4 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F2F0EC]/40 bg-[#080808]/85 text-[#F2F0EC] transition-colors group-hover:border-[#9E2028] group-hover:bg-[#9E2028]">
                <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
              </span>
              <span className="bg-[#080808]/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2F0EC]">
                Load Video
              </span>
            </div>
          </button>
        )}
      </div>

      <div className="flex items-center justify-between gap-4">
        <span className="truncate font-sans text-xs text-[#BFC1C5]">{props.title}</span>
        <a
          href={validated.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#BFC1C5] transition-colors hover:text-[#F2F0EC]"
        >
          <span>Watch on YouTube</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
