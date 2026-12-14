import { describe, expect, it } from 'vitest';
import { filterReleases, getAvailableReleaseYears, normalizeSearchText } from '@/lib/musicFilter';
import type { Release, Track } from '@/types/content';

const SAMPLE_RELEASES: readonly Release[] = [
  {
    id: 'rel-1',
    slug: 'alpha-record',
    title: 'Café Sessions',
    releaseType: 'album',
    releaseDate: '2022-10-12',
    era: 'Era I',
    description: null,
    coverMediaId: null,
    chapterId: 'ch-01',
    featuredArtists: [],
    spotifyType: null,
    spotifyId: null,
    relatedVideoIds: [],
    verificationStatus: 'verified',
    sourceIds: ['src-1'],
  },
  {
    id: 'rel-2',
    slug: 'beta-ep',
    title: 'Midnight Echoes',
    releaseType: 'ep',
    releaseDate: '2024-03-01',
    era: 'Era II',
    description: null,
    coverMediaId: null,
    chapterId: 'ch-02',
    featuredArtists: [],
    spotifyType: null,
    spotifyId: null,
    relatedVideoIds: [],
    verificationStatus: 'verified',
    sourceIds: ['src-1'],
  },
];

const SAMPLE_TRACKS: readonly Track[] = [
  {
    id: 'tr-1',
    slug: 'silver-crown',
    title: 'Silver Crown',
    releaseId: 'rel-2',
    trackNumber: 1,
    durationLabel: '3:12',
    featuredArtists: [],
    verificationStatus: 'verified',
    sourceIds: ['src-1'],
  },
];

describe('musicFilter', () => {
  it('normalizes diacritics and casing', () => {
    expect(normalizeSearchText('  Café  ')).toBe('cafe');
  });

  it('matches release titles diacritics-safely', () => {
    const res = filterReleases(SAMPLE_RELEASES, SAMPLE_TRACKS, {
      query: 'cafe',
      year: 'all',
      format: 'all',
    });
    expect(res.map((r) => r.id)).toEqual(['rel-1']);
  });

  it('matches track titles and returns the parent release', () => {
    const res = filterReleases(SAMPLE_RELEASES, SAMPLE_TRACKS, {
      query: 'silver crown',
      year: 'all',
      format: 'all',
    });
    expect(res.map((r) => r.id)).toEqual(['rel-2']);
  });

  it('combines year and format filters', () => {
    const res = filterReleases(SAMPLE_RELEASES, SAMPLE_TRACKS, {
      query: '',
      year: '2024',
      format: 'ep',
    });
    expect(res.map((r) => r.id)).toEqual(['rel-2']);
  });

  it('extracts sorted unique release years', () => {
    expect(getAvailableReleaseYears(SAMPLE_RELEASES)).toEqual(['2024', '2022']);
  });
});
