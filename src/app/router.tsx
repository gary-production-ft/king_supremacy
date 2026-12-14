import { lazy, Suspense, type ReactElement } from 'react';
import { createBrowserRouter, Navigate, type RouteObject } from 'react-router-dom';
import { LegacyMusicSlugRedirect } from '@/app/LegacyMusicSlugRedirect';
import { RootLayout } from '@/components/layout/RootLayout';
import { Loader } from '@/components/ui/Loader';

const HomePage = lazy(() => import('@/features/home/HomePage'));
const JourneyPage = lazy(() => import('@/features/timeline/JourneyPage'));
const MusicPage = lazy(() => import('@/features/music/MusicPage'));
const AlbumDetailPage = lazy(() => import('@/features/music/AlbumDetailPage'));
const TrackDetailPage = lazy(() => import('@/features/music/TrackDetailPage'));
const CollaborationsPage = lazy(() => import('@/features/collaborations/CollaborationsPage'));
const VisualsPage = lazy(() => import('@/features/videos/VisualsPage'));
const LegacyPage = lazy(() => import('@/features/legacy/LegacyPage'));
const CreditsPage = lazy(() => import('@/features/legal/CreditsPage'));
const NotFoundPage = lazy(() => import('@/app/NotFoundPage'));

function withSuspense(element: ReactElement): ReactElement {
  return <Suspense fallback={<Loader fullScreen />}>{element}</Suspense>;
}

const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: 'journey', element: withSuspense(<JourneyPage />) },
      { path: 'discography', element: withSuspense(<MusicPage />) },
      { path: 'album/:slug', element: withSuspense(<AlbumDetailPage />) },
      { path: 'track/:slug', element: withSuspense(<TrackDetailPage />) },
      { path: 'collaborations', element: withSuspense(<CollaborationsPage />) },
      { path: 'visuals', element: withSuspense(<VisualsPage />) },
      { path: 'legacy', element: withSuspense(<LegacyPage />) },
      { path: 'credits', element: withSuspense(<CreditsPage />) },
      // Redirects from Phase 1/2 routes
      { path: 'music', element: <Navigate to="/discography" replace /> },
      { path: 'music/:slug', element: <LegacyMusicSlugRedirect /> },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
];

export const router = createBrowserRouter(routes);
