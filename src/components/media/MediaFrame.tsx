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
 * Rights & attribution metadata are surfaced on /credits and enforced by verify:launch.
 */
export function MediaFrame({
  media,
  className,
  imgClassName,
  priority = false,
}: MediaFrameProps): ReactElement {
  const manifestEntry = assetManifest.find((entry) => entry.id === media.id);
  const focalPoint = manifestEntry?.focalPoint ?? '50% 50%';
  const isArtwork = manifestEntry?.isArtwork ?? false;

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
    </figure>
  );
}
