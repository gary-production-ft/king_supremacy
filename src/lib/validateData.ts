import type {
  Chapter,
  DocumentaryDataset,
  MediaItem,
  MediaRights,
  SourceRecord,
  VerifiableEntity,
  VerificationStatus,
} from '@/types/content';

const VALID_VERIFICATION_STATUSES: ReadonlySet<VerificationStatus> = new Set([
  'verified',
  'unverified',
]);

const VALID_MEDIA_RIGHTS: ReadonlySet<MediaRights> = new Set([
  'approved',
  'licensed',
  'pending-approval',
  'placeholder',
]);

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isVerifiableEntity(value: unknown): value is VerifiableEntity {
  if (!isRecord(value)) return false;
  if (!isNonEmptyString(value['id'])) return false;

  const status = value['verificationStatus'];
  if (typeof status !== 'string' || !VALID_VERIFICATION_STATUSES.has(status as VerificationStatus)) {
    return false;
  }

  const sourceIds = value['sourceIds'];
  if (!Array.isArray(sourceIds)) return false;
  return sourceIds.every((id) => isNonEmptyString(id));
}

export function isSourceRecord(value: unknown): value is SourceRecord {
  if (!isRecord(value)) return false;
  return (
    isNonEmptyString(value['id']) &&
    isNonEmptyString(value['title']) &&
    isNonEmptyString(value['publisher']) &&
    isNonEmptyString(value['url']) &&
    isNonEmptyString(value['accessedAt'])
  );
}

export function isMediaItem(value: unknown): value is MediaItem {
  if (!isVerifiableEntity(value)) return false;
  const record = value as unknown as Record<string, unknown>;
  const rights = record['rights'];
  return (
    isNonEmptyString(record['src']) &&
    isNonEmptyString(record['alt']) &&
    typeof rights === 'string' &&
    VALID_MEDIA_RIGHTS.has(rights as MediaRights) &&
    isNonEmptyString(record['rightsHolder'])
  );
}

export function isChapter(value: unknown): value is Chapter {
  if (!isVerifiableEntity(value)) return false;
  const record = value as unknown as Record<string, unknown>;
  return (
    typeof record['order'] === 'number' &&
    isNonEmptyString(record['slug']) &&
    isNonEmptyString(record['title'])
  );
}

export interface ValidationFailure {
  readonly collection: string;
  readonly entityId: string;
  readonly reason: string;
}

/**
 * Validates that:
 * 1. Every source record is well-formed and has a unique ID.
 * 2. Every "verified" entity has at least one sourceId and all sourceIds exist in `sources`.
 * 3. Every media item has non-empty alt text and valid rights metadata.
 * 4. Every release reference in tracks/collaborations resolves to a canonical release.
 */
export function validateDatasetIntegrity(dataset: DocumentaryDataset): readonly ValidationFailure[] {
  const failures: ValidationFailure[] = [];
  const sourceIds = new Set<string>();

  for (const source of dataset.sources) {
    if (!isSourceRecord(source)) {
      failures.push({
        collection: 'sources',
        entityId: isRecord(source) && isNonEmptyString(source['id']) ? source['id'] : 'unknown',
        reason: 'Malformed source record (requires id, title, publisher, url, accessedAt).',
      });
      continue;
    }
    if (sourceIds.has(source.id)) {
      failures.push({
        collection: 'sources',
        entityId: source.id,
        reason: 'Duplicate source id.',
      });
    }
    sourceIds.add(source.id);
  }

  const checkCollection = (collectionName: string, items: readonly VerifiableEntity[]): void => {
    const seenIds = new Set<string>();
    for (const item of items) {
      if (!isVerifiableEntity(item)) {
        failures.push({
          collection: collectionName,
          entityId: 'unknown',
          reason: 'Malformed verifiable entity.',
        });
        continue;
      }

      if (seenIds.has(item.id)) {
        failures.push({
          collection: collectionName,
          entityId: item.id,
          reason: 'Duplicate entity id.',
        });
      }
      seenIds.add(item.id);

      if (item.verificationStatus === 'verified') {
        if (item.sourceIds.length === 0) {
          failures.push({
            collection: collectionName,
            entityId: item.id,
            reason: 'Verified entity must reference at least one sourceId.',
          });
        }
        for (const sourceId of item.sourceIds) {
          if (!sourceIds.has(sourceId)) {
            failures.push({
              collection: collectionName,
              entityId: item.id,
              reason: `Referenced sourceId "${sourceId}" does not exist in sources table.`,
            });
          }
        }
      }
    }
  };

  checkCollection('chapters', dataset.chapters);
  checkCollection('releases', dataset.releases);
  checkCollection('tracks', dataset.tracks);
  checkCollection('collaborations', dataset.collaborations);
  checkCollection('mediaItems', dataset.mediaItems);
  checkCollection('videos', dataset.videos);
  checkCollection('milestones', dataset.milestones);

  for (const media of dataset.mediaItems) {
    const mediaId = media.id;
    if (!isMediaItem(media)) {
      failures.push({
        collection: 'mediaItems',
        entityId: mediaId,
        reason: 'MediaItem must include non-empty alt text, src, rights, and rightsHolder.',
      });
    }
  }

  const releaseIds = new Set(dataset.releases.map((r) => r.id));
  const mediaIds = new Set(dataset.mediaItems.map((m) => m.id));

  for (const video of dataset.videos) {
    if (!mediaIds.has(video.thumbnailMediaId)) {
      failures.push({
        collection: 'videos',
        entityId: video.id,
        reason: `Video references missing thumbnailMediaId "${video.thumbnailMediaId}".`,
      });
    }
  }
  for (const track of dataset.tracks) {
    if (!releaseIds.has(track.releaseId)) {
      failures.push({
        collection: 'tracks',
        entityId: track.id,
        reason: `Track references missing canonical releaseId "${track.releaseId}".`,
      });
    }
  }

  for (const collab of dataset.collaborations) {
    if (collab.releaseId !== null && !releaseIds.has(collab.releaseId)) {
      failures.push({
        collection: 'collaborations',
        entityId: collab.id,
        reason: `Collaboration references missing canonical releaseId "${collab.releaseId}".`,
      });
    }
  }

  return failures;
}
