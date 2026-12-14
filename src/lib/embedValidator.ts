import type { SpotifyResourceType } from '@/types/content';

export const ALLOWED_EMBED_HOSTS = new Set<string>([
  'open.spotify.com',
  'www.youtube-nocookie.com',
]);

const SPOTIFY_ID_PATTERN = /^[A-Za-z0-9]{22}$/;
const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;
const VALID_SPOTIFY_TYPES: ReadonlySet<SpotifyResourceType> = new Set([
  'artist',
  'album',
  'track',
  'playlist',
]);

export type ValidatedEmbed =
  | {
      readonly ok: true;
      readonly platform: 'spotify';
      readonly embedUrl: string;
      readonly externalUrl: string;
      readonly resourceType: SpotifyResourceType;
      readonly id: string;
    }
  | {
      readonly ok: true;
      readonly platform: 'youtube';
      readonly embedUrl: string;
      readonly externalUrl: string;
      readonly id: string;
    }
  | {
      readonly ok: false;
      readonly reason: string;
    };

export function isValidSpotifyId(id: string): boolean {
  return SPOTIFY_ID_PATTERN.test(id);
}

export function isValidYouTubeId(id: string): boolean {
  return YOUTUBE_ID_PATTERN.test(id);
}

export function isAllowedEmbedHost(urlString: string): boolean {
  try {
    const parsed = new URL(urlString);
    return parsed.protocol === 'https:' && ALLOWED_EMBED_HOSTS.has(parsed.hostname);
  } catch {
    return false;
  }
}

export function buildSpotifyEmbed(
  resourceType: SpotifyResourceType,
  id: string,
): ValidatedEmbed {
  if (!VALID_SPOTIFY_TYPES.has(resourceType)) {
    return { ok: false, reason: `Unsupported Spotify resource type: ${resourceType}` };
  }
  if (!isValidSpotifyId(id)) {
    return { ok: false, reason: 'Invalid Spotify ID format.' };
  }

  const embedUrl = `https://open.spotify.com/embed/${resourceType}/${id}?theme=0`;
  const externalUrl = `https://open.spotify.com/${resourceType}/${id}`;

  if (!isAllowedEmbedHost(embedUrl)) {
    return { ok: false, reason: 'Constructed Spotify URL failed host allowlist.' };
  }

  return {
    ok: true,
    platform: 'spotify',
    embedUrl,
    externalUrl,
    resourceType,
    id,
  };
}

export function buildYouTubeEmbed(id: string): ValidatedEmbed {
  if (!isValidYouTubeId(id)) {
    return { ok: false, reason: 'Invalid YouTube video ID format.' };
  }

  const embedUrl = `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
  const externalUrl = `https://www.youtube.com/watch?v=${id}`;

  if (!isAllowedEmbedHost(embedUrl)) {
    return { ok: false, reason: 'Constructed YouTube URL failed host allowlist.' };
  }

  return {
    ok: true,
    platform: 'youtube',
    embedUrl,
    externalUrl,
    id,
  };
}
