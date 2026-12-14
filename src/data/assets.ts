import crownSlotPlaceholder from '@/assets/placeholders/king-crown-slot.svg';
import heroPortraitRef from '@/assets/placeholders/pdf/ref-29-1290x860.webp';
import introPortraitRef from '@/assets/placeholders/pdf/ref-36-1108x860.webp';
import independentLiveRef from '@/assets/placeholders/pdf/ref-27-1200x700.webp';
import hustleStageRef from '@/assets/placeholders/pdf/ref-22-1000x667.webp';
import carnivalCoverRef from '@/assets/placeholders/pdf/ref-19-1024x1024.webp';
import gorillaBounceCoverRef from '@/assets/placeholders/pdf/ref-21-1024x1024.webp';
import champagneTalkCoverRef from '@/assets/placeholders/pdf/ref-18-1024x1024.webp';
import newLifeCoverRef from '@/assets/placeholders/pdf/ref-34-1024x1024.webp';
import visualLiveRef from '@/assets/placeholders/pdf/ref-31-1290x860.webp';
import collabStudioRef from '@/assets/placeholders/pdf/ref-23-1693x720.webp';
import closingPortraitRef from '@/assets/placeholders/pdf/ref-17-1290x860.webp';
import type { MediaRights } from '@/types/content';

export type AssetSlot =
  | 'hero'
  | 'documentary-intro'
  | 'independent-beginning'
  | 'mtv-hustle'
  | 'era-carnival'
  | 'era-gorilla-bounce'
  | 'era-champagne-talk'
  | 'era-new-life'
  | 'visual-archive'
  | 'collaborations'
  | 'legacy-closing'
  | 'crown-3d';

export interface AssetManifestEntry {
  readonly id: string;
  readonly slot: AssetSlot;
  readonly file: string;
  readonly width: number;
  readonly height: number;
  readonly focalPoint: string;
  readonly alt: string;
  readonly credit: string;
  readonly rights: MediaRights;
  readonly sourceNote: string;
  readonly isArtwork: boolean;
}

/**
 * Canonical Asset Manifest.
 * Extracted PDF reference imagery is strictly dev-only ("pending-approval")
 * and blocks production launch via `npm run verify:launch`.
 */
export const assetManifest: readonly AssetManifestEntry[] = [
  {
    id: 'media-hero-portrait',
    slot: 'hero',
    file: heroPortraitRef,
    width: 1290,
    height: 860,
    focalPoint: '50% 22%',
    alt: 'Wide studio portrait of KING in a black leather coat with arms outstretched',
    credit: 'Red Bull India (Blueprint Reference)',
    rights: 'pending-approval',
    sourceNote: 'Extracted from docs/Create Artist Documentary Website.pdf (Page 4)',
    isArtwork: false,
  },
  {
    id: 'media-intro-portrait',
    slot: 'documentary-intro',
    file: introPortraitRef,
    width: 1108,
    height: 860,
    focalPoint: '50% 25%',
    alt: 'Close editorial portrait of KING wearing dark sunglasses and a beige corduroy jacket',
    credit: 'Editorial Reference (Blueprint Page 2)',
    rights: 'pending-approval',
    sourceNote: 'Extracted from docs/Create Artist Documentary Website.pdf (Page 2)',
    isArtwork: false,
  },
  {
    id: 'media-independent-live',
    slot: 'independent-beginning',
    file: independentLiveRef,
    width: 1200,
    height: 700,
    focalPoint: '50% 25%',
    alt: 'Monochrome live performance photograph of KING seated on stage with a microphone',
    credit: 'Live Performance Reference (Blueprint Page 5)',
    rights: 'pending-approval',
    sourceNote: 'Extracted from docs/Create Artist Documentary Website.pdf (Page 5)',
    isArtwork: false,
  },
  {
    id: 'media-hustle-stage',
    slot: 'mtv-hustle',
    file: hustleStageRef,
    width: 1000,
    height: 667,
    focalPoint: '50% 35%',
    alt: 'KING performing live on stage in a dark warehouse-lit setting',
    credit: 'Stage Performance Reference (Blueprint Page 7)',
    rights: 'pending-approval',
    sourceNote: 'Extracted from docs/Create Artist Documentary Website.pdf (Page 7)',
    isArtwork: false,
  },
  {
    id: 'media-cover-carnival',
    slot: 'era-carnival',
    file: carnivalCoverRef,
    width: 1024,
    height: 1024,
    focalPoint: '50% 50%',
    alt: 'Official album artwork reference for The Carnival by KING',
    credit: 'Kingsclan Records (Blueprint Reference)',
    rights: 'pending-approval',
    sourceNote: 'Extracted from docs/Create Artist Documentary Website.pdf (Page 3)',
    isArtwork: true,
  },
  {
    id: 'media-cover-gorilla-bounce',
    slot: 'era-gorilla-bounce',
    file: gorillaBounceCoverRef,
    width: 1024,
    height: 1024,
    focalPoint: '50% 50%',
    alt: 'Official album artwork reference for The Gorilla Bounce by KING',
    credit: 'Kingsclan Records (Blueprint Reference)',
    rights: 'pending-approval',
    sourceNote: 'Extracted from docs/Create Artist Documentary Website.pdf (Page 7)',
    isArtwork: true,
  },
  {
    id: 'media-cover-champagne-talk',
    slot: 'era-champagne-talk',
    file: champagneTalkCoverRef,
    width: 1024,
    height: 1024,
    focalPoint: '50% 50%',
    alt: 'Official album artwork reference for Champagne Talk by KING',
    credit: 'Warner Music India (Blueprint Reference)',
    rights: 'pending-approval',
    sourceNote: 'Extracted from docs/Create Artist Documentary Website.pdf (Page 3)',
    isArtwork: true,
  },
  {
    id: 'media-cover-new-life',
    slot: 'era-new-life',
    file: newLifeCoverRef,
    width: 1024,
    height: 1024,
    focalPoint: '50% 50%',
    alt: 'Official album artwork reference for New Life by KING',
    credit: 'Warner Music India (Blueprint Reference)',
    rights: 'pending-approval',
    sourceNote: 'Extracted from docs/Create Artist Documentary Website.pdf (Page 3)',
    isArtwork: true,
  },
  {
    id: 'media-visual-live',
    slot: 'visual-archive',
    file: visualLiveRef,
    width: 1290,
    height: 860,
    focalPoint: '50% 25%',
    alt: 'KING performing live bathed in crimson stage lighting',
    credit: 'Concert Reference (Blueprint Page 1)',
    rights: 'pending-approval',
    sourceNote: 'Extracted from docs/Create Artist Documentary Website.pdf (Page 1)',
    isArtwork: false,
  },
  {
    id: 'media-collab-studio',
    slot: 'collaborations',
    file: collabStudioRef,
    width: 1693,
    height: 720,
    focalPoint: '50% 30%',
    alt: 'KING in a recording studio booth at a condenser microphone',
    credit: 'Studio Session Reference (Blueprint Page 7)',
    rights: 'pending-approval',
    sourceNote: 'Extracted from docs/Create Artist Documentary Website.pdf (Page 7)',
    isArtwork: false,
  },
  {
    id: 'media-closing-portrait',
    slot: 'legacy-closing',
    file: closingPortraitRef,
    width: 1290,
    height: 860,
    focalPoint: '50% 25%',
    alt: 'KING in a black leather coat framing a crown gesture against a bold crimson backdrop',
    credit: 'Red Bull India (Blueprint Page 8)',
    rights: 'pending-approval',
    sourceNote: 'Extracted from docs/Create Artist Documentary Website.pdf (Page 8)',
    isArtwork: false,
  },
  {
    id: 'media-crown-slot-placeholder',
    slot: 'crown-3d',
    file: crownSlotPlaceholder,
    width: 600,
    height: 600,
    focalPoint: '50% 50%',
    alt: 'Static crown emblem placeholder reserving the lazy-loaded 3D crown stage',
    credit: 'Internal Production Placeholder (No Third-Party Rights)',
    rights: 'placeholder',
    sourceNote: 'Internal SVG stand-in for Phase 3 procedural/GLB crown',
    isArtwork: false,
  },
];
