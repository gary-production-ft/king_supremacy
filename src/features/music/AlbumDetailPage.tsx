import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import type { ReactElement } from 'react';
import { Link, useParams } from 'react-router-dom';
import { NotFoundPage } from '@/app/NotFoundPage';
import { Container } from '@/components/layout/Container';
import { EmbedFrame } from '@/components/media/EmbedFrame';
import { MediaFrame } from '@/components/media/MediaFrame';
import { VinylPlayer } from '@/components/media/VinylPlayer';
import { PageTransition } from '@/components/motion/PageTransition';
import {
  getMediaById,
  getSourcesForEntity,
  getVerifiedReleaseBySlug,
  selectVerifiedReleases,
  selectVerifiedTracksForRelease,
  selectVerifiedVideos,
} from '@/data';
import { usePageMeta } from '@/hooks/usePageMeta';

export function AlbumDetailPage(): ReactElement {
  const { slug } = useParams<{ slug: string }>();
  const release = slug ? getVerifiedReleaseBySlug(slug) : undefined;

  usePageMeta({
    title: release ? `${release.title} — KING Discography` : 'Release Not Found — KING',
    description:
      release?.description ?? 'Canonical release record in the KING artist documentary archive.',
    path: release ? `/album/${release.slug}` : '/discography',
    ogType: release ? 'music.album' : 'website',
    jsonLd: release
      ? {
          '@context': 'https://schema.org',
          '@type': 'MusicAlbum',
          name: release.title,
          datePublished: release.releaseDate ?? undefined,
          byArtist: { '@type': 'Person', name: 'KING' },
        }
      : null,
  });

  if (!release) {
    return <NotFoundPage />;
  }

  const allReleases = selectVerifiedReleases();
  const currentIndex = allReleases.findIndex((r) => r.id === release.id);
  const prevRelease = currentIndex > 0 ? allReleases[currentIndex - 1] : undefined;
  const nextRelease =
    currentIndex >= 0 && currentIndex < allReleases.length - 1
      ? allReleases[currentIndex + 1]
      : undefined;

  const cover =
    getMediaById(release.coverMediaId) ?? getMediaById('media-hero-portrait');
  const releaseTracks = selectVerifiedTracksForRelease(release.id);
  const releaseSources = getSourcesForEntity(release);

  const relatedVideoSet = new Set(release.relatedVideoIds);
  const relatedVideos = selectVerifiedVideos().filter((v) => relatedVideoSet.has(v.id));

  return (
    <PageTransition>
      <article className="bg-[#080808] py-28 md:py-36">
        <Container>
          <Link
            to="/discography"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#BFC1C5] transition-colors hover:text-[#F2F0EC]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Discography</span>
          </Link>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Artwork & Vinyl Deck */}
            <div className="space-y-6 lg:col-span-5">
              {cover ? (
                <MediaFrame media={cover} priority className="aspect-square w-full" />
              ) : null}
              <VinylPlayer
                title={release.title}
                era={release.era}
                releaseDate={release.releaseDate}
              />
            </div>

            {/* Metadata & Tracklist */}
            <div className="space-y-8 lg:col-span-7">
              <header className="space-y-4 border-b border-[#BFC1C5]/15 pb-6">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#BFC1C5]">
                  <span className="border-l-2 border-[#9E2028] pl-2 text-[#F2F0EC]">
                    {release.releaseType}
                  </span>
                  {release.releaseDate ? <span>· {release.releaseDate}</span> : null}
                  {release.era ? <span>· {release.era}</span> : null}
                </div>
                <h1 className="font-display text-4xl tracking-wide text-[#F2F0EC] md:text-6xl">
                  {release.title}
                </h1>
                {release.description ? (
                  <p className="max-w-2xl text-sm leading-relaxed text-[#BFC1C5] md:text-base">
                    {release.description}
                  </p>
                ) : null}
                {release.featuredArtists.length > 0 ? (
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#BFC1C5]/80">
                    Featured: {release.featuredArtists.join(', ')}
                  </p>
                ) : null}
              </header>

              {/* Tracklist */}
              <section aria-labelledby="tracklist-heading" className="space-y-4">
                <h2
                  id="tracklist-heading"
                  className="font-mono text-xs uppercase tracking-[0.24em] text-[#BFC1C5]"
                >
                  Tracklist
                </h2>
                {releaseTracks.length > 0 ? (
                  <ol className="divide-y divide-[#BFC1C5]/12 border-y border-[#BFC1C5]/12">
                    {releaseTracks.map((track) => (
                      <li
                        key={track.id}
                        className="flex items-center justify-between gap-4 py-3.5 text-sm"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs text-[#BFC1C5]/60">
                            {String(track.trackNumber).padStart(2, '0')}
                          </span>
                          <div>
                            <Link
                              to={`/track/${track.slug}`}
                              className="text-[#F2F0EC] underline decoration-[#BFC1C5]/25 underline-offset-4 hover:decoration-[#9E2028]"
                            >
                              {track.title}
                            </Link>
                            {track.featuredArtists.length > 0 ? (
                              <span className="ml-2 font-mono text-xs text-[#BFC1C5]/70">
                                ft. {track.featuredArtists.join(', ')}
                              </span>
                            ) : null}
                          </div>
                        </div>
                        {track.durationLabel ? (
                          <span className="font-mono text-xs text-[#BFC1C5]/70">
                            {track.durationLabel}
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="font-mono text-xs text-[#BFC1C5]/70">
                    Tracklist pending primary-source verification.
                  </p>
                )}
              </section>

              {/* Spotify Embed */}
              {release.spotifyType && release.spotifyId ? (
                <section aria-labelledby="spotify-embed-heading" className="space-y-3">
                  <h2
                    id="spotify-embed-heading"
                    className="font-mono text-xs uppercase tracking-[0.24em] text-[#BFC1C5]"
                  >
                    Listen on Spotify
                  </h2>
                  <EmbedFrame
                    platform="spotify"
                    resourceType={release.spotifyType}
                    id={release.spotifyId}
                    title={`${release.title} on Spotify`}
                  />
                </section>
              ) : null}

              {/* Source References */}
              {releaseSources.length > 0 ? (
                <footer className="border-t border-[#BFC1C5]/15 pt-5">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#BFC1C5]/60">
                      Sources:
                    </span>
                    {releaseSources.map((src) => (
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
            </div>
          </div>

          {/* Related Videos */}
          {relatedVideos.length > 0 ? (
            <section aria-labelledby="related-videos-heading" className="mt-16 border-t border-[#BFC1C5]/15 pt-12">
              <h2
                id="related-videos-heading"
                className="mb-8 font-mono text-xs uppercase tracking-[0.24em] text-[#BFC1C5]"
              >
                Related Visuals
              </h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {relatedVideos.map((video) => (
                  <EmbedFrame
                    key={video.id}
                    platform="youtube"
                    id={video.youtubeId}
                    title={video.title}
                    thumbnail={getMediaById(video.thumbnailMediaId)}
                  />
                ))}
              </div>
            </section>
          ) : null}

          {/* Prev / Next Release Navigation */}
          {prevRelease || nextRelease ? (
            <nav
              aria-label="Adjacent releases"
              className="mt-16 flex items-center justify-between border-t border-[#BFC1C5]/15 pt-8"
            >
              {prevRelease ? (
                <Link
                  to={`/album/${prevRelease.slug}`}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#BFC1C5] hover:text-[#F2F0EC]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{prevRelease.title}</span>
                </Link>
              ) : (
                <span />
              )}

              {nextRelease ? (
                <Link
                  to={`/album/${nextRelease.slug}`}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#BFC1C5] hover:text-[#F2F0EC]"
                >
                  <span>{nextRelease.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : null}
            </nav>
          ) : null}
        </Container>
      </article>
    </PageTransition>
  );
}

export default AlbumDetailPage;
