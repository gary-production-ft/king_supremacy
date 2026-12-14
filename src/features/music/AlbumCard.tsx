import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { MediaFrame } from '@/components/media/MediaFrame';
import { getMediaById } from '@/data';
import { extractReleaseYear } from '@/lib/musicFilter';
import type { Release } from '@/types/content';

interface AlbumCardProps {
  readonly release: Release;
}

export function AlbumCard({ release }: AlbumCardProps): ReactElement {
  const cover =
    getMediaById(release.coverMediaId) ?? getMediaById('media-hero-portrait');
  const year = extractReleaseYear(release.releaseDate);

  return (
    <Link
      to={`/album/${release.slug}`}
      className="group flex flex-col border border-[#BFC1C5]/15 bg-[#151515] transition-colors duration-200 hover:border-[#BFC1C5]/40"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[#080808]">
        {cover ? (
          <MediaFrame
            media={cover}
            className="h-full w-full"
            imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#BFC1C5]/75">
            <span>{release.releaseType}</span>
            {year ? <span className="text-[#F2F0EC]">{year}</span> : null}
          </div>
          <h2 className="font-display text-2xl tracking-wide text-[#F2F0EC] group-hover:text-[#BFC1C5]">
            {release.title}
          </h2>
        </div>

        <div className="flex items-center justify-between border-t border-[#BFC1C5]/12 pt-3 font-mono text-[11px] uppercase tracking-[0.16em]">
          <span className="text-[#BFC1C5]">{release.era ?? 'Verified Release'}</span>
          <span className="text-[#F2F0EC] transition-colors group-hover:text-[#BFC1C5]">
            View album →
          </span>
        </div>
      </div>
    </Link>
  );
}

export function AlbumCardSkeleton(): ReactElement {
  return (
    <div
      aria-hidden="true"
      className="flex animate-pulse flex-col border border-[#BFC1C5]/12 bg-[#151515]"
    >
      <div className="aspect-square w-full bg-[#080808]" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-20 bg-[#BFC1C5]/10" />
        <div className="h-6 w-3/4 bg-[#BFC1C5]/15" />
      </div>
    </div>
  );
}
