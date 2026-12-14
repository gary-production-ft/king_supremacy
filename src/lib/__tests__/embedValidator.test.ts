import { describe, expect, it } from 'vitest';
import {
  buildSpotifyEmbed,
  buildYouTubeEmbed,
  isAllowedEmbedHost,
  isValidSpotifyId,
  isValidYouTubeId,
} from '@/lib/embedValidator';

describe('embedValidator', () => {
  it('validates strict Spotify 22-char base62 IDs and builds open.spotify.com URLs', () => {
    const validId = '4aawyAB9vmqN3uQ7FjRGTy';
    expect(isValidSpotifyId(validId)).toBe(true);

    const res = buildSpotifyEmbed('album', validId);
    expect(res.ok).toBe(true);
    if (res.ok && res.platform === 'spotify') {
      expect(res.embedUrl).toBe(`https://open.spotify.com/embed/album/${validId}?theme=0`);
      expect(isAllowedEmbedHost(res.embedUrl)).toBe(true);
    }
  });

  it('rejects malformed or injected Spotify IDs', () => {
    expect(buildSpotifyEmbed('album', 'bad-id')).toEqual({
      ok: false,
      reason: 'Invalid Spotify ID format.',
    });
    expect(buildSpotifyEmbed('album', '4aawyAB9vmqN3uQ7FjRGTy?evil=1').ok).toBe(false);
  });

  it('validates strict YouTube 11-char IDs and builds www.youtube-nocookie.com URLs', () => {
    const validId = 'dQw4w9WgXcQ';
    expect(isValidYouTubeId(validId)).toBe(true);

    const res = buildYouTubeEmbed(validId);
    expect(res.ok).toBe(true);
    if (res.ok && res.platform === 'youtube') {
      expect(res.embedUrl).toBe(`https://www.youtube-nocookie.com/embed/${validId}?rel=0`);
      expect(isAllowedEmbedHost(res.embedUrl)).toBe(true);
    }
  });

  it('rejects non-allowlisted embed hosts and invalid YouTube IDs', () => {
    expect(isAllowedEmbedHost('https://evil.example.com/embed/123')).toBe(false);
    expect(isAllowedEmbedHost('http://open.spotify.com/embed/album/123')).toBe(false);
    expect(isAllowedEmbedHost('https://www.youtube.com/embed/dQw4w9WgXcQ')).toBe(false);
    expect(buildYouTubeEmbed('too-short').ok).toBe(false);
  });
});
