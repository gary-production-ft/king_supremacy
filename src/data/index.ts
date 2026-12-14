import { chapters } from '@/data/chapters';
import { collaborations } from '@/data/collaborations';
import { mediaItems } from '@/data/mediaItems';
import { milestones } from '@/data/milestones';
import { releases } from '@/data/releases';
import { sources } from '@/data/sources';
import { tracks } from '@/data/tracks';
import { videos } from '@/data/videos';
import type {
  Chapter,
  Collaboration,
  DocumentaryDataset,
  MediaItem,
  Milestone,
  Release,
  SourceRecord,
  Track,
  VerifiableEntity,
  VideoItem,
} from '@/types/content';

export { chapters };

export const documentaryDataset: DocumentaryDataset = {
  sources,
  chapters,
  releases,
  tracks,
  collaborations,
  mediaItems,
  videos,
  milestones,
};

/**
 * Filters any verifiable collection to strictly verified items backed by at least one source.
 * Unverified items are never exposed to public documentary views.
 */
export function selectVerified<T extends VerifiableEntity>(items: readonly T[]): readonly T[] {
  return items.filter(
    (item) => item.verificationStatus === 'verified' && item.sourceIds.length > 0,
  );
}

/**
 * Returns chapter structural outline (order, slug, title) while stripping unverified factual fields.
 */
export function selectChapterOutline(): readonly Pick<
  Chapter,
  'id' | 'order' | 'slug' | 'title' | 'verificationStatus'
>[] {
  return chapters.map(({ id, order, slug, title, verificationStatus }) => ({
    id,
    order,
    slug,
    title,
    verificationStatus,
  }));
}

export function selectVerifiedReleases(): readonly Release[] {
  return selectVerified(releases);
}

export function selectVerifiedTracks(): readonly Track[] {
  return selectVerified(tracks);
}

export function selectVerifiedMilestones(): readonly Milestone[] {
  return selectVerified(milestones);
}

export function selectVerifiedTracksForRelease(releaseId: string): readonly Track[] {
  return selectVerified(tracks)
    .filter((track) => track.releaseId === releaseId)
    .sort((a, b) => a.trackNumber - b.trackNumber);
}

export function selectVerifiedMilestonesForChapter(chapterId: string): readonly Milestone[] {
  return selectVerified(milestones).filter((milestone) => milestone.chapterId === chapterId);
}

export function selectVerifiedReleasesForChapter(chapterId: string): readonly Release[] {
  return selectVerified(releases).filter((release) => release.chapterId === chapterId);
}

export function selectVerifiedVideos(): readonly VideoItem[] {
  return selectVerified(videos);
}

export function selectVerifiedCollaborations(): readonly Collaboration[] {
  return selectVerified(collaborations);
}

export function getReleaseById(id: string | null): Release | undefined {
  if (!id) return undefined;
  return selectVerified(releases).find((release) => release.id === id);
}

export function getVerifiedReleaseBySlug(slug: string): Release | undefined {
  return selectVerified(releases).find((release) => release.slug === slug);
}

export function getVerifiedTrackBySlug(slug: string): Track | undefined {
  return selectVerified(tracks).find((track) => track.slug === slug);
}

export function getMediaById(id: string | null): MediaItem | undefined {
  if (!id) return undefined;
  return mediaItems.find((item) => item.id === id);
}

export function getSourcesForEntity(entity: VerifiableEntity): readonly SourceRecord[] {
  const idSet = new Set(entity.sourceIds);
  return sources.filter((source) => idSet.has(source.id));
}
