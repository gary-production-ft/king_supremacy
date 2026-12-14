import { assetManifest } from '@/data/assets';
import type { MediaItem } from '@/types/content';

export const mediaItems: readonly MediaItem[] = assetManifest.map((entry) => ({
  id: entry.id,
  kind: entry.slot === 'crown-3d' ? 'model-slot' : 'image',
  src: entry.file,
  alt: entry.alt,
  rights: entry.rights,
  rightsHolder: entry.credit,
  width: entry.width,
  height: entry.height,
  caption:
    entry.rights === 'pending-approval'
      ? `DEV REFERENCE (${entry.credit}) — PENDING APPROVAL`
      : '3D CROWN STAGE — STATIC PLACEHOLDER',
  verificationStatus: 'unverified',
  sourceIds: [],
}));
