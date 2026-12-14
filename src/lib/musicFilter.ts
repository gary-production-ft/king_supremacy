import type { Release, ReleaseFormat, Track } from '@/types/content';

export interface MusicFilterCriteria {
  readonly query: string;
  readonly year: string; // 'all' or 4-digit year
  readonly format: 'all' | ReleaseFormat;
}

/**
 * Normalizes text for diacritics-safe, case-insensitive search.
 */
export function normalizeSearchText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function extractReleaseYear(releaseDate: string | null): string | null {
  if (!releaseDate) return null;
  const match = /^(\d{4})/.exec(releaseDate.trim());
  return match?.[1] ?? null;
}

export function getAvailableReleaseYears(releases: readonly Release[]): readonly string[] {
  const years = new Set<string>();
  for (const release of releases) {
    const year = extractReleaseYear(release.releaseDate);
    if (year) years.add(year);
  }
  return Array.from(years).sort((a, b) => b.localeCompare(a));
}

/**
 * Filters verified releases by:
 * - normalized query matching release title OR any track title in that release
 * - release year
 * - release format
 */
export function filterReleases(
  releases: readonly Release[],
  tracks: readonly Track[],
  criteria: MusicFilterCriteria,
): readonly Release[] {
  const normalizedQuery = normalizeSearchText(criteria.query);

  const trackTitlesByRelease = new Map<string, string[]>();
  if (normalizedQuery.length > 0) {
    for (const track of tracks) {
      const list = trackTitlesByRelease.get(track.releaseId) ?? [];
      list.push(normalizeSearchText(track.title));
      trackTitlesByRelease.set(track.releaseId, list);
    }
  }

  return releases.filter((release) => {
    if (criteria.format !== 'all' && release.releaseType !== criteria.format) {
      return false;
    }

    if (criteria.year !== 'all') {
      const year = extractReleaseYear(release.releaseDate);
      if (year !== criteria.year) {
        return false;
      }
    }

    if (normalizedQuery.length > 0) {
      const releaseMatches = normalizeSearchText(release.title).includes(normalizedQuery);
      if (releaseMatches) return true;

      const trackTitles = trackTitlesByRelease.get(release.id) ?? [];
      return trackTitles.some((title) => title.includes(normalizedQuery));
    }

    return true;
  });
}
