import type { Collaboration } from '@/types/content';

export const collaborations: readonly Collaboration[] = [
  {
    id: 'collab-nick-jonas-afterlife',
    collaboratorName: 'Nick Jonas',
    projectTitle: 'Maan Meri Jaan (Afterlife)',
    role: 'Featured Artist & Co-Vocalist',
    releaseDate: '2023-03',
    releaseId: 'rel-maan-meri-jaan-afterlife',
    trackId: 'tr-maan-meri-jaan-afterlife',
    chapterId: 'ch-06-champagne-talk',
    officialListenUrl: 'https://open.spotify.com/artist/5NHm4TU5Twz7owibYxJfFU',
    isInternational: true,
    isFilmContribution: false,
    verificationStatus: 'verified',
    sourceIds: ['src-indiatoday-afterlife', 'src-1883-interview'],
  },
  {
    id: 'collab-drishyam-2',
    collaboratorName: 'Drishyam 2 (Original Motion Picture)',
    projectTitle: 'Sahi Galat',
    role: 'Bollywood Playback Singer',
    releaseDate: '2022',
    releaseId: null,
    trackId: null,
    chapterId: 'ch-10-beyond-music',
    officialListenUrl: 'https://open.spotify.com/artist/5NHm4TU5Twz7owibYxJfFU',
    isInternational: false,
    isFilmContribution: true,
    verificationStatus: 'verified',
    sourceIds: ['src-wikipedia-king'],
  },
];
