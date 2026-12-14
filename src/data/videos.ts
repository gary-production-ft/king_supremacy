import type { VideoItem } from '@/types/content';

/**
 * Official verified YouTube video references.
 * Every entry carries a validated 11-character YouTube ID and primary source URL.
 */
export const videos: readonly VideoItem[] = [
  {
    id: 'vid-maan-meri-jaan',
    title: 'Maan Meri Jaan — Official Music Video',
    category: 'music-video',
    youtubeId: 'VuG7ge_8I2Y',
    thumbnailMediaId: 'media-cover-champagne-talk',
    releaseDate: '2022',
    officialSourceUrl: 'https://www.youtube.com/watch?v=VuG7ge_8I2Y',
    verificationStatus: 'verified',
    sourceIds: ['src-yt-maan-meri-jaan'],
  },
  {
    id: 'vid-tu-aake-dekhle',
    title: 'Tu Aake Dekhle — Official Music Video',
    category: 'music-video',
    youtubeId: 'A66TYFdz8YA',
    thumbnailMediaId: 'media-cover-carnival',
    releaseDate: '2020',
    officialSourceUrl: 'https://www.youtube.com/watch?v=A66TYFdz8YA',
    verificationStatus: 'verified',
    sourceIds: ['src-yt-tu-aake-dekhle'],
  },
  {
    id: 'vid-oops',
    title: 'OOPS — Official Music Video (with Zahrah S Khan)',
    category: 'music-video',
    youtubeId: 'wo2-ldwHqyQ',
    thumbnailMediaId: 'media-cover-champagne-talk',
    releaseDate: '2022',
    officialSourceUrl: 'https://www.youtube.com/watch?v=wo2-ldwHqyQ',
    verificationStatus: 'verified',
    sourceIds: ['src-yt-oops'],
  },
  {
    id: 'vid-pablo',
    title: 'PABLO — Official Music Video',
    category: 'music-video',
    youtubeId: '-Xx0xnlBVzc',
    thumbnailMediaId: 'media-visual-live',
    releaseDate: '2022',
    officialSourceUrl: 'https://www.youtube.com/watch?v=-Xx0xnlBVzc',
    verificationStatus: 'verified',
    sourceIds: ['src-yt-pablo'],
  },
  {
    id: 'vid-afterlife',
    title: 'King x Nick Jonas — Maan Meri Jaan (Afterlife) [Official Video]',
    category: 'music-video',
    youtubeId: 'bKFXdd5iDO8',
    thumbnailMediaId: 'media-collab-studio',
    releaseDate: '2023-03',
    officialSourceUrl: 'https://www.youtube.com/watch?v=bKFXdd5iDO8',
    verificationStatus: 'verified',
    sourceIds: ['src-yt-afterlife'],
  },
];
