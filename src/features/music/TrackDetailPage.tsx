import { ArrowLeft, ExternalLink } from 'lucide-react';
import type { ReactElement } from 'react';
import { Link, useParams } from 'react-router-dom';
import { NotFoundPage } from '@/app/NotFoundPage';
import { Container } from '@/components/layout/Container';
import { PageTransition } from '@/components/motion/PageTransition';
import { getReleaseById, getSourcesForEntity, getVerifiedTrackBySlug } from '@/data';
import { usePageMeta } from '@/hooks/usePageMeta';

export function TrackDetailPage(): ReactElement {
  const { slug } = useParams<{ slug: string }>();
  const track = slug ? getVerifiedTrackBySlug(slug) : undefined;
  const release = track ? getReleaseById(track.releaseId) : undefined;

  usePageMeta({
    title: track ? `${track.title} — KING Discography` : 'Track Not Found — KING',
    description: track
      ? `${track.title}${release ? ` from ${release.title}` : ''} in the KING documentary archive.`
      : 'Track record not found.',
    path: track ? `/track/${track.slug}` : '/discography',
  });

  if (!track) {
    return <NotFoundPage />;
  }

  const trackSources = getSourcesForEntity(track);

  return (
    <PageTransition>
      <article className="bg-[#080808] py-28 md:py-36">
        <Container className="max-w-3xl space-y-10">
          <Link
            to={release ? `/album/${release.slug}` : '/discography'}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#BFC1C5] hover:text-[#F2F0EC]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{release ? `Back to ${release.title}` : 'Back to Discography'}</span>
          </Link>

          <header className="space-y-4 border-b border-[#BFC1C5]/15 pb-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#BFC1C5]">
              Track {String(track.trackNumber).padStart(2, '0')}
              {release ? ` · ${release.title}` : ''}
            </p>
            <h1 className="font-display text-5xl tracking-wide text-[#F2F0EC] md:text-7xl">
              {track.title}
            </h1>
            {track.featuredArtists.length > 0 ? (
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#BFC1C5]">
                Featured: {track.featuredArtists.join(', ')}
              </p>
            ) : null}
          </header>

          {trackSources.length > 0 ? (
            <footer className="space-y-2">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#BFC1C5]">
                Sources
              </h2>
              <div className="flex flex-wrap gap-4">
                {trackSources.map((src) => (
                  <a
                    key={src.id}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#BFC1C5] underline decoration-[#BFC1C5]/30 underline-offset-4 hover:text-[#F2F0EC]"
                  >
                    <span>{src.title}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </footer>
          ) : null}
        </Container>
      </article>
    </PageTransition>
  );
}

export default TrackDetailPage;
