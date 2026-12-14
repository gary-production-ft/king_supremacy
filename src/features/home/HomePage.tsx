import type { ReactElement } from 'react';
import { PageTransition } from '@/components/motion/PageTransition';
import { HeroSection } from '@/features/home/HeroSection';
import {
  ArtisticEvolutionSection,
  ClosingLegacySection,
  CollaborationsPreviewSection,
  DiscographyPreviewSection,
  IndependentBeginningSection,
  MtvHustleSection,
  TheBeginningSection,
  VisualArchivePreviewSection,
} from '@/features/home/HomepageNarrativeSections';
import { JourneyPreviewSection } from '@/features/home/JourneyPreviewSection';
import { usePageMeta } from '@/hooks/usePageMeta';

export function HomePage(): ReactElement {
  usePageMeta({
    title: 'KING — BEYOND THE CROWN',
    description: 'KING (Arpan Kumar Chandel) — An artist. A journey. An evolution.',
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'KING',
      alternateName: 'Arpan Kumar Chandel',
      description: 'Indian rapper, singer, and songwriter.',
      sameAs: [
        'https://open.spotify.com/artist/5NHm4TU5Twz7owibYxJfFU',
        'https://www.youtube.com/channel/UCrtOnzd9dWH9lXTAB-64Hfg',
        'https://www.instagram.com/ifeelking/',
      ],
    },
  });

  return (
    <PageTransition>
      {/* 1. Cinematic Hero */}
      <HeroSection />
      {/* 2. The Beginning */}
      <TheBeginningSection />
      {/* 3. The Independent Beginning */}
      <IndependentBeginningSection />
      {/* 4. MTV Hustle */}
      <MtvHustleSection />
      {/* 5. Artistic Evolution */}
      <ArtisticEvolutionSection />
      {/* 6. Interactive Career Timeline */}
      <JourneyPreviewSection />
      {/* 7. Complete Discography Preview */}
      <DiscographyPreviewSection />
      {/* 8. Music & Video Archive Preview */}
      <VisualArchivePreviewSection />
      {/* 9. Collaborations */}
      <CollaborationsPreviewSection />
      {/* 10. Legacy & Closing */}
      <ClosingLegacySection />
    </PageTransition>
  );
}

export default HomePage;
