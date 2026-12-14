import type { ReactElement } from 'react';
import { Navigate, useParams } from 'react-router-dom';

export function LegacyMusicSlugRedirect(): ReactElement {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={slug ? `/album/${slug}` : '/discography'} replace />;
}
