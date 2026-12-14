import { ExternalLink } from 'lucide-react';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { MediaFrame } from '@/components/media/MediaFrame';
import { PageTransition } from '@/components/motion/PageTransition';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getMediaById, getReleaseById, selectVerifiedCollaborations } from '@/data';
import { usePageMeta } from '@/hooks/usePageMeta';

export function CollaborationsPage(): ReactElement {
  usePageMeta({
    title: 'Collaborations — KING — BEYOND THE CROWN',
    description:
      'Verified collaborations, featured appearances, and film contributions by KING.',
    path: '/collaborations',
  });

  const verifiedCollaborations = selectVerifiedCollaborations();

  return (
    <PageTransition>
      <section className="bg-[#080808] py-28 md:py-36">
        <Container>
          <SectionHeading
            eyebrow="Collaborations Archive"
            title="Shared Frames & Credits"
            description="Verified collaborations linked directly to canonical release records. Unverified credits are withheld."
          />

          {verifiedCollaborations.length > 0 ? (
            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
              {verifiedCollaborations.map((collab) => {
                const release = getReleaseById(collab.releaseId);
                const artwork =
                  getMediaById(release?.coverMediaId ?? null) ??
                  getMediaById('media-collab-studio');
                return (
                  <article
                    key={collab.id}
                    className="flex flex-col justify-between gap-6 border border-[#BFC1C5]/15 bg-[#151515] p-6 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-5">
                      {artwork ? (
                        <MediaFrame
                          media={artwork}
                          className="h-24 w-24 shrink-0"
                          showPlaceholderBadge={false}
                        />
                      ) : null}
                      <div className="space-y-1.5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#BFC1C5]">
                          {collab.releaseDate ?? 'Date Pending'} · {collab.role}
                        </p>
                        <h2 className="font-display text-2xl tracking-wide text-[#F2F0EC]">
                          {collab.projectTitle}
                        </h2>
                        <p className="text-sm text-[#BFC1C5]">With {collab.collaboratorName}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      {release ? (
                        <Link
                          to={`/album/${release.slug}`}
                          className="border border-[#BFC1C5]/25 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2F0EC] transition-colors hover:border-[#9E2028]"
                        >
                          View Album
                        </Link>
                      ) : null}
                      {collab.officialListenUrl ? (
                        <a
                          href={collab.officialListenUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#BFC1C5] hover:text-[#F2F0EC]"
                        >
                          <span>Listen</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 border border-[#BFC1C5]/15 bg-[#151515] p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F2F0EC]">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#9E2028] align-middle" />
                Collaborations In Research
              </p>
            </div>
          )}
        </Container>
      </section>
    </PageTransition>
  );
}

export default CollaborationsPage;
