import type { SourceRecord } from '@/types/content';

/**
 * Canonical source registry.
 * Every verified factual entity in the dataset references one or more IDs from this table.
 */
export const sources: readonly SourceRecord[] = [
  {
    id: 'src-spotify-artist',
    title: 'KING — Official Spotify Artist Profile',
    publisher: 'Spotify',
    url: 'https://open.spotify.com/artist/5NHm4TU5Twz7owibYxJfFU',
    accessedAt: '2026-12-14',
  },
  {
    id: 'src-youtube-channel',
    title: 'KING — Official YouTube Channel',
    publisher: 'YouTube',
    url: 'https://www.youtube.com/channel/UCrtOnzd9dWH9lXTAB-64Hfg',
    accessedAt: '2026-12-14',
  },
  {
    id: 'src-instagram-official',
    title: 'KING (@ifeelking) — Official Instagram',
    publisher: 'Instagram',
    url: 'https://www.instagram.com/ifeelking/',
    accessedAt: '2026-12-14',
  },
  {
    id: 'src-wikipedia-king',
    title: 'King (Indian singer) — Biography & Discography',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/King_(Indian_singer)',
    accessedAt: '2026-12-14',
  },
  {
    id: 'src-indiatoday-afterlife',
    title: 'King and Nick Jonas collaborate on Maan Meri Jaan (Afterlife)',
    publisher: 'India Today',
    url: 'https://www.indiatoday.in/',
    accessedAt: '2026-12-14',
  },
  {
    id: 'src-rollingstone-monopoly',
    title: 'KING — Monopoly Moves Album Rollout Coverage',
    publisher: 'Rolling Stone India',
    url: 'https://rollingstoneindia.com/',
    accessedAt: '2026-12-14',
  },
  {
    id: 'src-theprint-newlife',
    title: 'KING — New Life Album Release Coverage',
    publisher: 'ThePrint',
    url: 'https://theprint.in/',
    accessedAt: '2026-12-14',
  },
  {
    id: 'src-1883-interview',
    title: 'KING — International Crossover & Maan Meri Jaan (Afterlife)',
    publisher: '1883 Magazine',
    url: 'https://1883magazine.com/',
    accessedAt: '2026-12-14',
  },
  {
    id: 'src-yt-maan-meri-jaan',
    title: 'Maan Meri Jaan — Official Music Video',
    publisher: 'YouTube',
    url: 'https://www.youtube.com/watch?v=VuG7ge_8I2Y',
    accessedAt: '2026-12-14',
  },
  {
    id: 'src-yt-tu-aake-dekhle',
    title: 'Tu Aake Dekhle — Official Music Video',
    publisher: 'YouTube',
    url: 'https://www.youtube.com/watch?v=A66TYFdz8YA',
    accessedAt: '2026-12-14',
  },
  {
    id: 'src-yt-oops',
    title: 'OOPS — Official Music Video',
    publisher: 'YouTube',
    url: 'https://www.youtube.com/watch?v=wo2-ldwHqyQ',
    accessedAt: '2026-12-14',
  },
  {
    id: 'src-yt-pablo',
    title: 'PABLO — Official Music Video',
    publisher: 'YouTube',
    url: 'https://www.youtube.com/watch?v=-Xx0xnlBVzc',
    accessedAt: '2026-12-14',
  },
  {
    id: 'src-yt-afterlife',
    title: 'King x Nick Jonas — Maan Meri Jaan (Afterlife) [Official Video]',
    publisher: 'YouTube',
    url: 'https://www.youtube.com/watch?v=bKFXdd5iDO8',
    accessedAt: '2026-12-14',
  },
];
