import type { Chapter } from '@/types/content';

/**
 * 10-chapter documentary spine for KING (Arpan Kumar Chandel).
 * Every published summary and timeframe is backed by primary/credible source IDs.
 */
export const chapters: readonly Chapter[] = [
  {
    id: 'ch-01-first-notes',
    order: 1,
    slug: 'first-notes',
    title: 'First Notes',
    summary:
      'Born Arpan Kumar Chandel on October 10, 1995 in Uttar Pradesh and raised between Uttar Pradesh and New Delhi, he played under-20 national-level football and attended Dyal Singh College before leaving college to pursue music full-time.',
    timeframeLabel: '1995 – 2012',
    featuredMediaId: 'media-intro-portrait',
    verificationStatus: 'verified',
    sourceIds: ['src-wikipedia-king'],
  },
  {
    id: 'ch-02-independent-beginning',
    order: 2,
    slug: 'independent-beginning',
    title: 'Independent Beginning',
    summary:
      'In 2012, he launched his YouTube channel as King Rocco, working odd jobs to fund basic production software and uploading independent tracks to build an underground audience.',
    timeframeLabel: '2012 – 2018',
    featuredMediaId: 'media-independent-live',
    verificationStatus: 'verified',
    sourceIds: ['src-wikipedia-king', 'src-youtube-channel'],
  },
  {
    id: 'ch-03-hustle',
    order: 3,
    slug: 'hustle',
    title: 'Hustle',
    summary:
      'National breakthrough arrived in 2019 on the inaugural season of MTV Hustle, where his melodic rap style and songwriting carried him to the finals. He later returned in Season 2 as a Squad Boss.',
    timeframeLabel: '2019',
    featuredMediaId: 'media-hustle-stage',
    verificationStatus: 'verified',
    sourceIds: ['src-wikipedia-king'],
  },
  {
    id: 'ch-04-carnival',
    order: 4,
    slug: 'carnival',
    title: 'Carnival',
    summary:
      'His debut studio album The Carnival (September 2020) introduced breakout tracks including "Tu Aake Dekhle" and "Ghumshudaa," establishing his melodic crossover sound across India.',
    timeframeLabel: '2020',
    featuredMediaId: 'media-cover-carnival',
    verificationStatus: 'verified',
    sourceIds: ['src-wikipedia-king', 'src-spotify-artist'],
  },
  {
    id: 'ch-05-gorilla-bounce',
    order: 5,
    slug: 'gorilla-bounce',
    title: 'Gorilla Bounce',
    summary:
      'Following The Carnival, he released his second studio album The Gorilla Bounce in October 2021, expanding his production palette and live-stage presence.',
    timeframeLabel: '2021',
    featuredMediaId: 'media-cover-gorilla-bounce',
    verificationStatus: 'verified',
    sourceIds: ['src-spotify-artist'],
  },
  {
    id: 'ch-06-champagne-talk',
    order: 6,
    slug: 'champagne-talk',
    title: 'Champagne Talk',
    summary:
      'Released in September 2022 via Warner Music India, Champagne Talk featured "Maan Meri Jaan," "Oops," and "Pablo." In 2023, he teamed up with Nick Jonas on the international remix "Maan Meri Jaan (Afterlife)."',
    timeframeLabel: '2022 – 2023',
    featuredMediaId: 'media-cover-champagne-talk',
    verificationStatus: 'verified',
    sourceIds: ['src-wikipedia-king', 'src-indiatoday-afterlife', 'src-1883-interview'],
  },
  {
    id: 'ch-07-new-life',
    order: 7,
    slug: 'new-life',
    title: 'New Life',
    summary:
      'In October 2023, KING released New Life, a cross-cultural studio project featuring international collaborations.',
    timeframeLabel: '2023',
    featuredMediaId: 'media-cover-new-life',
    verificationStatus: 'verified',
    sourceIds: ['src-theprint-newlife', 'src-spotify-artist'],
  },
  {
    id: 'ch-08-expanding-the-sound',
    order: 8,
    slug: 'expanding-the-sound',
    title: 'Expanding the Sound',
    summary:
      'In August 2024, he rolled out Monopoly Moves, returning to a sharper hip-hop and rap focus with listening sessions and full album release.',
    timeframeLabel: '2024',
    featuredMediaId: 'media-visual-live',
    verificationStatus: 'verified',
    sourceIds: ['src-wikipedia-king', 'src-rollingstone-monopoly'],
  },
  {
    id: 'ch-09-next-chapter',
    order: 9,
    slug: 'next-chapter',
    title: 'Next Chapter',
    summary: null,
    timeframeLabel: null,
    featuredMediaId: null,
    verificationStatus: 'unverified',
    sourceIds: [],
  },
  {
    id: 'ch-10-beyond-music',
    order: 10,
    slug: 'beyond-music',
    title: 'Beyond Music',
    summary:
      'Alongside Bollywood playback ("Sahi Galat" for Drishyam 2) and international festival appearances including Wireless, KING continues to represent modern Indian pop and hip-hop globally.',
    timeframeLabel: '2022 – Present',
    featuredMediaId: 'media-closing-portrait',
    verificationStatus: 'verified',
    sourceIds: ['src-1883-interview', 'src-instagram-official'],
  },
];
