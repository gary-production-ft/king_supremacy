import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useState, type ReactElement } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { EmbedFrame } from '@/components/media/EmbedFrame';
import { PageTransition } from '@/components/motion/PageTransition';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { selectVerifiedReleases, selectVerifiedTracks } from '@/data';
import { AlbumCard, AlbumCardSkeleton } from '@/features/music/AlbumCard';
import { useDebounce } from '@/hooks/useDebounce';
import { usePageMeta } from '@/hooks/usePageMeta';
import { filterReleases, getAvailableReleaseYears } from '@/lib/musicFilter';
import type { ReleaseFormat } from '@/types/content';

const FORMAT_OPTIONS: ReadonlyArray<{ value: 'all' | ReleaseFormat; label: string }> = [
  { value: 'all', label: 'All Formats' },
  { value: 'album', label: 'Albums' },
  { value: 'ep', label: 'EPs' },
  { value: 'single', label: 'Singles' },
  { value: 'soundtrack', label: 'Soundtracks' },
  { value: 'collaboration', label: 'Collaborations' },
];

function isValidFormat(value: string | null): value is 'all' | ReleaseFormat {
  return FORMAT_OPTIONS.some((opt) => opt.value === value);
}

export function MusicPage(): ReactElement {
  usePageMeta({
    title: 'Discography — KING — BEYOND THE CROWN',
    description: 'Canonical discography, releases, and verified tracklists for KING.',
    path: '/discography',
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const rawFormat = searchParams.get('format');
  const formatFilter: 'all' | ReleaseFormat = isValidFormat(rawFormat) ? rawFormat : 'all';
  const yearFilter = searchParams.get('year') ?? 'all';

  const [queryInput, setQueryInput] = useState<string>(initialQuery);
  const debouncedQuery = useDebounce(queryInput, 250);
  const isDebouncing = queryInput !== debouncedQuery;

  // Keep local input synced on browser back/forward
  useEffect(() => {
    setQueryInput(searchParams.get('q') ?? '');
  }, [searchParams]);

  // Sync debounced query into URL search params
  useEffect(() => {
    const currentQ = searchParams.get('q') ?? '';
    if (debouncedQuery === currentQ) return;

    const next = new URLSearchParams(searchParams);
    if (debouncedQuery.trim().length > 0) {
      next.set('q', debouncedQuery.trim());
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  }, [debouncedQuery, searchParams, setSearchParams]);

  const verifiedReleases = useMemo(() => selectVerifiedReleases(), []);
  const verifiedTracks = useMemo(() => selectVerifiedTracks(), []);
  const availableYears = useMemo(
    () => getAvailableReleaseYears(verifiedReleases),
    [verifiedReleases],
  );

  const filteredReleases = useMemo(
    () =>
      filterReleases(verifiedReleases, verifiedTracks, {
        query: debouncedQuery,
        year: yearFilter,
        format: formatFilter,
      }),
    [debouncedQuery, formatFilter, verifiedReleases, verifiedTracks, yearFilter],
  );

  const updateFilterParam = (key: 'format' | 'year', value: string): void => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const clearFilters = (): void => {
    setQueryInput('');
    setSearchParams({});
  };

  const hasActiveFilters =
    queryInput.trim().length > 0 || formatFilter !== 'all' || yearFilter !== 'all';

  return (
    <PageTransition>
      <section className="bg-[#080808] py-28 md:py-36">
        <Container>
          <SectionHeading
            eyebrow="Discography Archive"
            title="Music & Releases"
            description="Canonical release records and verified tracklists. Every entry traces to a primary discography source."
          />

          {/* Search & Filter Controls */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-y border-[#BFC1C5]/15 py-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <label
                htmlFor="music-search"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-[#BFC1C5]"
              >
                Search Albums &amp; Tracks
              </label>
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#BFC1C5]/60"
                  aria-hidden="true"
                />
                <input
                  id="music-search"
                  type="search"
                  value={queryInput}
                  onChange={(e) => {
                    setQueryInput(e.target.value);
                  }}
                  placeholder="Filter by release or track title..."
                  className="min-h-11 w-full border border-[#BFC1C5]/25 bg-[#151515] pl-10 pr-10 text-sm text-[#F2F0EC] placeholder:text-[#BFC1C5]/45 focus:border-[#F2F0EC]"
                />
                {queryInput.length > 0 ? (
                  <button
                    type="button"
                    aria-label="Clear search query"
                    onClick={() => {
                      setQueryInput('');
                    }}
                    className="absolute right-2 inline-flex min-h-8 min-w-8 items-center justify-center text-[#BFC1C5] hover:text-[#F2F0EC] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="music-format"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-[#BFC1C5]"
              >
                Format
              </label>
              <select
                id="music-format"
                value={formatFilter}
                onChange={(e) => {
                  updateFilterParam('format', e.target.value);
                }}
                className="min-h-11 w-full border border-[#BFC1C5]/25 bg-[#151515] px-3 text-sm text-[#F2F0EC] focus:border-[#F2F0EC]"
              >
                {FORMAT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="music-year"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-[#BFC1C5]"
              >
                Year
              </label>
              <select
                id="music-year"
                value={yearFilter}
                onChange={(e) => {
                  updateFilterParam('year', e.target.value);
                }}
                className="min-h-11 w-full border border-[#BFC1C5]/25 bg-[#151515] px-3 text-sm text-[#F2F0EC] focus:border-[#F2F0EC]"
              >
                <option value="all">All Years</option>
                {availableYears.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results */}
          {isDebouncing ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AlbumCardSkeleton />
              <AlbumCardSkeleton />
              <AlbumCardSkeleton />
            </div>
          ) : filteredReleases.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredReleases.map((release) => (
                <AlbumCard key={release.id} release={release} />
              ))}
            </div>
          ) : (
            <div className="mt-12 border border-[#BFC1C5]/15 bg-[#151515] p-10 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#F2F0EC]">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#9E2028] align-middle" />
                {verifiedReleases.length === 0 ? 'Archive In Research' : 'No Matching Releases'}
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm text-[#BFC1C5]">
                {verifiedReleases.length === 0
                  ? 'No verified discography entries are published yet. Releases appear here once primary-source citations are added to src/data.'
                  : 'No verified releases or tracks match the active search and filter criteria.'}
              </p>
              {hasActiveFilters ? (
                <div className="mt-6">
                  <Button variant="secondary" onClick={clearFilters}>
                    Reset Filters
                  </Button>
                </div>
              ) : null}
            </div>
          )}

          {/* Official Spotify Artist Embed */}
          <section
            aria-labelledby="spotify-artist-heading"
            className="mt-20 border-t border-[#BFC1C5]/15 pt-14"
          >
            <h2
              id="spotify-artist-heading"
              className="mb-6 font-mono text-xs uppercase tracking-[0.24em] text-[#BFC1C5]"
            >
              Official Discography Stream — Spotify
            </h2>
            <EmbedFrame
              platform="spotify"
              resourceType="artist"
              id="5NHm4TU5Twz7owibYxJfFU"
              title="KING Official Spotify Artist Catalog"
            />
          </section>
        </Container>
      </section>
    </PageTransition>
  );
}

export default MusicPage;
