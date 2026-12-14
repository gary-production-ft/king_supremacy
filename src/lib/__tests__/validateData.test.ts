import { describe, expect, it } from 'vitest';
import { validateDatasetIntegrity } from '@/lib/validateData';
import type { DocumentaryDataset } from '@/types/content';

function createEmptyDataset(): DocumentaryDataset {
  return {
    sources: [],
    chapters: [],
    releases: [],
    tracks: [],
    collaborations: [],
    mediaItems: [],
    videos: [],
    milestones: [],
  };
}

describe('validateDatasetIntegrity', () => {
  it('passes when all items are unverified with empty sources', () => {
    const dataset: DocumentaryDataset = {
      ...createEmptyDataset(),
      chapters: [
        {
          id: 'ch-01',
          order: 1,
          slug: 'first-notes',
          title: 'First Notes',
          summary: null,
          timeframeLabel: null,
          featuredMediaId: null,
          verificationStatus: 'unverified',
          sourceIds: [],
        },
      ],
    };

    expect(validateDatasetIntegrity(dataset)).toEqual([]);
  });

  it('fails when a verified entity has no sourceIds', () => {
    const dataset: DocumentaryDataset = {
      ...createEmptyDataset(),
      chapters: [
        {
          id: 'ch-01',
          order: 1,
          slug: 'first-notes',
          title: 'First Notes',
          summary: 'Verified summary',
          timeframeLabel: '2019',
          featuredMediaId: null,
          verificationStatus: 'verified',
          sourceIds: [],
        },
      ],
    };

    const failures = validateDatasetIntegrity(dataset);
    expect(failures.length).toBeGreaterThan(0);
    expect(failures[0]?.entityId).toBe('ch-01');
  });

  it('fails when a verified entity references a missing sourceId', () => {
    const dataset: DocumentaryDataset = {
      ...createEmptyDataset(),
      milestones: [
        {
          id: 'ms-01',
          chapterId: 'ch-01',
          dateLabel: '2022',
          headline: 'Verified milestone',
          detail: null,
          verificationStatus: 'verified',
          sourceIds: ['missing-src'],
        },
      ],
    };

    const failures = validateDatasetIntegrity(dataset);
    expect(failures.some((f) => f.reason.includes('missing-src'))).toBe(true);
  });

  it('passes when a verified entity references an existing source record', () => {
    const dataset: DocumentaryDataset = {
      ...createEmptyDataset(),
      sources: [
        {
          id: 'src-01',
          title: 'Official Press Release',
          publisher: 'Label',
          url: 'https://example.com/press',
          accessedAt: '2026-12-14',
        },
      ],
      milestones: [
        {
          id: 'ms-01',
          chapterId: 'ch-01',
          dateLabel: '2022',
          headline: 'Verified milestone',
          detail: null,
          verificationStatus: 'verified',
          sourceIds: ['src-01'],
        },
      ],
    };

    expect(validateDatasetIntegrity(dataset)).toEqual([]);
  });
});
