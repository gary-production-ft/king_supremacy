export type VerificationStatus = 'verified' | 'unverified';

export type MediaRights = 'approved' | 'licensed' | 'pending-approval' | 'placeholder';

export type ReleaseFormat = 'album' | 'ep' | 'single' | 'soundtrack' | 'collaboration';

export type VideoCategory =
  | 'music-video'
  | 'live-performance'
  | 'interview'
  | 'behind-the-scenes'
  | 'documentary';

export type SpotifyResourceType = 'artist' | 'album' | 'track' | 'playlist';

export interface SourceRecord {
  readonly id: string;
  readonly title: string;
  readonly publisher: string;
  readonly url: string;
  readonly accessedAt: string; // ISO-8601 date string
}

export interface VerifiableEntity {
  readonly id: string;
  readonly verificationStatus: VerificationStatus;
  readonly sourceIds: readonly string[];
}

export interface Chapter extends VerifiableEntity {
  readonly order: number;
  readonly slug: string;
  readonly title: string;
  /** Factual editorial summary — only rendered publicly when verificationStatus === 'verified' */
  readonly summary: string | null;
  readonly timeframeLabel: string | null;
  readonly featuredMediaId: string | null;
}

export interface Release extends VerifiableEntity {
  readonly slug: string;
  readonly title: string;
  readonly releaseType: ReleaseFormat;
  readonly releaseDate: string | null; // ISO YYYY-MM-DD or YYYY
  readonly era: string | null;
  readonly description: string | null;
  readonly coverMediaId: string | null;
  readonly chapterId: string;
  readonly featuredArtists: readonly string[];
  readonly spotifyType: SpotifyResourceType | null;
  readonly spotifyId: string | null;
  readonly relatedVideoIds: readonly string[];
}

export interface Track extends VerifiableEntity {
  readonly slug: string;
  readonly title: string;
  readonly releaseId: string;
  readonly trackNumber: number;
  readonly durationLabel: string | null;
  readonly featuredArtists: readonly string[];
}

export interface Collaboration extends VerifiableEntity {
  readonly collaboratorName: string;
  readonly projectTitle: string;
  readonly role: string;
  readonly releaseDate: string | null;
  readonly releaseId: string | null;
  readonly trackId: string | null;
  readonly chapterId: string;
  readonly officialListenUrl: string | null;
  readonly isInternational: boolean;
  readonly isFilmContribution: boolean;
}

export interface MediaItem extends VerifiableEntity {
  readonly kind: 'image' | 'video-reference' | 'model-slot';
  readonly src: string;
  readonly webpSrc?: string;
  readonly avifSrc?: string;
  readonly alt: string;
  readonly rights: MediaRights;
  readonly rightsHolder: string;
  readonly width: number;
  readonly height: number;
  readonly caption?: string;
}

export interface VideoItem extends VerifiableEntity {
  readonly title: string;
  readonly category: VideoCategory;
  readonly youtubeId: string;
  readonly thumbnailMediaId: string;
  readonly releaseDate: string | null;
  readonly officialSourceUrl: string;
}

export interface Milestone extends VerifiableEntity {
  readonly chapterId: string;
  readonly dateLabel: string | null;
  readonly headline: string;
  readonly detail: string | null;
}

export interface DocumentaryDataset {
  readonly sources: readonly SourceRecord[];
  readonly chapters: readonly Chapter[];
  readonly releases: readonly Release[];
  readonly tracks: readonly Track[];
  readonly collaborations: readonly Collaboration[];
  readonly mediaItems: readonly MediaItem[];
  readonly videos: readonly VideoItem[];
  readonly milestones: readonly Milestone[];
}
