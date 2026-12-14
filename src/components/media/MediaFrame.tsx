import type { ReactElement } from 'react';
import { assetManifest } from '@/data/assets';
import { cn } from '@/lib/cn';
import type { MediaItem } from '@/types/content';

interface MediaFrameProps {
  readonly media: MediaItem;
  readonly className?: string;
  readonly imgClassName?: string;
  readonly priority?: boolean;
  readonly showPlaceholderBadge?: boolean;
}

/**
 * Rights-aware, WebP/AVIF-ready media renderer.
 * Applies a subtle desaturation editorial grade on photography (never on official album artwork).
 */
export function MediaFrame({
  media,
  className,
  imgClassName,
  priority = false,
  showPlaceholderBadge = true,
}: MediaFrameProps): ReactElement {
  const manifestEntry = assetManifest.find((entry) => entry.id === media.id);
  const focalPoint = manifestEntry?.focalPoint ?? '50% 50%';
  const isArtwork = manifestEntry?.isArtwork ?? false;
  const isPendingOrPlaceholder =
    media.rights === 'placeholder' || media.rights === 'pending-approval';

  return (
    <figure className={cn('relative overflow-hidden bg-[#080808]', className)}>
      <picture>
        {media.avifSrc ? <source srcSet={media.avifSrc} type="image/avif" /> : null}
        {media.webpSrc ? <source srcSet={media.webpSrc} type="image/webp" /> : null}
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          style={{ objectPosition: focalPoint }}
          className={cn(
            'h-full w-full object-cover',
            !isArtwork && media.kind === 'image' && 'saturate-[0.88] contrast-[1.04]',
            imgClassName,
          )}
        />
      </picture>
      {showPlaceholderBadge && isPendingOrPlaceholder ? (
        <figcaption className="pointer-events-none absolute bottom-3 left-3 z-[25] border border-[#BFC1C5]/25 bg-[#080808]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#BFC1C5]">
          {media.caption ?? 'DEV REFERENCE — PENDING APPROVAL'}
        </figcaption>
      ) : null}
    </figure>
  );
}
