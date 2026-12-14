import { ExternalLink } from 'lucide-react';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { MediaFrame } from '@/components/media/MediaFrame';
import {
  getMediaById,
  getSourcesForEntity,
  selectVerifiedMilestonesForChapter,
  selectVerifiedReleasesForChapter,
} from '@/data';
import { cn } from '@/lib/cn';
import type { Chapter } from '@/types/content';

interface ChapterCardProps {
  readonly chapter: Chapter;
  readonly isActive: boolean;
  readonly className?: string;
}

export function ChapterCard({ chapter, isActive, className }: ChapterCardProps): ReactElement {
  const isVerified = chapter.verificationStatus === 'verified' && chapter.sourceIds.length > 0;
  const media =
    getMediaById(chapter.featuredMediaId) ?? getMediaById('media-hero-portrait');
  const releases = selectVerifiedReleasesForChapter(chapter.id);
  const milestones = selectVerifiedMilestonesForChapter(chapter.id);
  const chapterSources = isVerified ? getSourcesForEntity(chapter) : [];

  return (
    <article
      id={chapter.slug}
      aria-labelledby={`chapter-title-${chapter.id}`}
      className={cn(
        'relative flex h-full flex-col justify-between border border-[#BFC1C5]/15 bg-[#080808]/88 p-6 transition-colors duration-300 md:p-10',
        isActive ? 'border-[#BFC1C5]/35' : 'border-[#BFC1C5]/15',
        className,
      )}
    >
      {/* Top Bar: Oversized Number + Year/Status */}
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className="font-display text-5xl leading-none tracking-tight text-[#F2F0EC]/45 md:text-7xl"
        >
          {String(chapter.order).padStart(2, '0')}
        </span>
        <div className="text-right">
          {isVerified && chapter.timeframeLabel ? (
            <p className="border-r-2 border-[#9E2028] pr-2.5 font-mono text-xs uppercase tracking-[0.24em] text-[#F2F0EC]">
              {chapter.timeframeLabel}
            </p>
          ) : (
            <span className="inline-block border border-[#BFC1C5]/20 bg-[#151515] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#BFC1C5]">
              In Research
            </span>
          )}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="my-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="space-y-4 lg:col-span-7">
          <h2
            id={`chapter-title-${chapter.id}`}
            className="font-display text-3xl tracking-wide text-[#F2F0EC] md:text-4xl"
          >
            {chapter.title}
          </h2>

          {isVerified && chapter.summary ? (
            <p className="max-w-xl text-sm leading-relaxed text-[#BFC1C5] md:text-base">
              {chapter.summary}
            </p>
          ) : (
            <p className="max-w-xl border-l-2 border-[#9E2028]/60 pl-4 text-sm leading-relaxed text-[#BFC1C5]/80">
              Primary sources for this chapter are currently under archival verification. No
              unverified dates, quotes, or career claims are published.
            </p>
          )}

          {/* Verified Milestones */}
          {milestones.length > 0 ? (
            <div className="space-y-2 pt-2">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#BFC1C5]/70">
                Verified Milestones
              </h3>
              <ul className="space-y-2">
                {milestones.map((m) => (
                  <li
                    key={m.id}
                    className="border-l border-[#BFC1C5]/25 pl-3 text-xs text-[#F2F0EC]"
                  >
                    {m.dateLabel ? (
                      <span className="mr-2 font-mono text-[#BFC1C5]">{m.dateLabel}</span>
                    ) : null}
                    <span>{m.headline}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* Associated Verified Releases */}
          {releases.length > 0 ? (
            <div className="space-y-2 pt-2">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#BFC1C5]/70">
                Associated Releases
              </h3>
              <div className="flex flex-wrap gap-2">
                {releases.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/album/${rel.slug}`}
                    className="border border-[#BFC1C5]/25 bg-[#151515] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2F0EC] transition-colors hover:border-[#9E2028]"
                  >
                    {rel.title}
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Imagery */}
        {media ? (
          <div className="lg:col-span-5">
            <MediaFrame media={media} className="aspect-[4/3] w-full" />
          </div>
        ) : null}
      </div>

      {/* Bottom Bar: Source References */}
      <div className="border-t border-[#BFC1C5]/12 pt-4">
        {chapterSources.length > 0 ? (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#BFC1C5]">
              Sources:
            </span>
            {chapterSources.map((src) => (
              <a
                key={src.id}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#BFC1C5] underline decoration-[#BFC1C5]/30 underline-offset-4 hover:text-[#F2F0EC]"
              >
                <span>{src.publisher}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        ) : (
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#BFC1C5]">
            Source Registry: Pending Primary Citation
          </p>
        )}
      </div>
    </article>
  );
}
