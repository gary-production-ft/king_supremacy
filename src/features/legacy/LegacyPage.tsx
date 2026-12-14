import { ExternalLink } from 'lucide-react';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { MediaFrame } from '@/components/media/MediaFrame';
import { ImageReveal } from '@/components/motion/ImageReveal';
import { PageTransition } from '@/components/motion/PageTransition';
import { TextReveal } from '@/components/motion/TextReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  getMediaById,
  getReleaseById,
  selectVerifiedCollaborations,
  selectVerifiedMilestones,
  selectVerifiedReleases,
} from '@/data';
import { usePageMeta } from '@/hooks/usePageMeta';

export function LegacyPage(): ReactElement {
  usePageMeta({
    title: 'Legacy & Collaborations — KING Documentary',
    description:
      'Verified collaborations, canonical milestones, and the closing chapter of KING.',
    path: '/legacy',
  });
  const verifiedCollaborations = selectVerifiedCollaborations();
  const verifiedMilestones = selectVerifiedMilestones();
  const verifiedReleases = selectVerifiedReleases();
  const internationalCollabs = verifiedCollaborations.filter((c) => c.isInternational);
  const filmContributions = verifiedCollaborations.filter((c) => c.isFilmContribution);
  const closingVisual = getMediaById('media-closing-portrait');

  return (
    <PageTransition>
      {/* Collaborations Archive */}
      <section aria-labelledby="collaborations-heading" className="bg-[#080808] pt-28 pb-20 md:pt-36">
        <Container>
          <SectionHeading
            eyebrow="Collaborations Archive"
            title="Shared Frames & Credits"
            description="Verified collaborations linked directly to canonical release records. Unverified credits are withheld."
          />

          {verifiedCollaborations.length > 0 ? (
            <div className="mt-12 overflow-x-auto border-t border-[#BFC1C5]/15">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#BFC1C5]/15 font-mono text-[11px] uppercase tracking-[0.2em] text-[#BFC1C5]/70">
                    <th className="py-4 pr-6 font-normal">Artist</th>
                    <th className="py-4 pr-6 font-normal">Project / Song</th>
                    <th className="py-4 pr-6 font-normal">Release Date</th>
                    <th className="py-4 pr-6 font-normal">Associated Release</th>
                    <th className="py-4 font-normal text-right">Official Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#BFC1C5]/12">
                  {verifiedCollaborations.map((collab) => {
                    const release = getReleaseById(collab.releaseId);
                    return (
                      <tr key={collab.id} className="hover:bg-[#151515]">
                        <td className="py-4 pr-6 font-medium text-[#F2F0EC]">
                          {collab.collaboratorName}
                        </td>
                        <td className="py-4 pr-6 text-[#BFC1C5]">
                          {collab.projectTitle}{' '}
                          <span className="font-mono text-xs text-[#BFC1C5]">
                            ({collab.role})
                          </span>
                        </td>
                        <td className="py-4 pr-6 font-mono text-xs text-[#BFC1C5]">
                          {collab.releaseDate ?? '—'}
                        </td>
                        <td className="py-4 pr-6">
                          {release ? (
                            <Link
                              to={`/album/${release.slug}`}
                              className="font-mono text-xs uppercase tracking-[0.14em] text-[#F2F0EC] underline decoration-[#9E2028] underline-offset-4"
                            >
                              {release.title}
                            </Link>
                          ) : (
                            <span className="font-mono text-xs text-[#BFC1C5]/50">—</span>
                          )}
                        </td>
                        <td className="py-4 text-right">
                          {collab.officialListenUrl ? (
                            <a
                              href={collab.officialListenUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.16em] text-[#BFC1C5] hover:text-[#F2F0EC]"
                            >
                              <span>Listen</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="font-mono text-xs text-[#BFC1C5]/50">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="mt-10 border border-[#BFC1C5]/15 bg-[#151515] p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F2F0EC]">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#9E2028] align-middle" />
                Collaborations In Research
              </p>
              <p className="mt-2 text-sm text-[#BFC1C5]">
                Verified collaboration records will appear here once primary-source credits are
                entered into the dataset.
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* Legacy Closing Chapter */}
      <section
        aria-labelledby="legacy-closing-heading"
        className="border-t border-[#BFC1C5]/15 bg-[#080808] py-24 md:py-32"
      >
        <Container className="space-y-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-6">
              <TextReveal>
                <SectionHeading
                  eyebrow="Closing Chapter"
                  title="THE STORY DOESN'T END HERE."
                  description="The next chapter is still being written."
                />
              </TextReveal>

              <dl className="grid grid-cols-2 gap-6 border-t border-[#BFC1C5]/15 pt-6">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#BFC1C5]/70">
                    Verified Milestones
                  </dt>
                  <dd className="mt-1 font-display text-3xl text-[#F2F0EC]">
                    {verifiedMilestones.length}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#BFC1C5]/70">
                    Canonical Releases
                  </dt>
                  <dd className="mt-1 font-display text-3xl text-[#F2F0EC]">
                    {verifiedReleases.length}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#BFC1C5]/70">
                    International Collabs
                  </dt>
                  <dd className="mt-1 font-display text-3xl text-[#F2F0EC]">
                    {internationalCollabs.length}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#BFC1C5]/70">
                    Film Contributions
                  </dt>
                  <dd className="mt-1 font-display text-3xl text-[#F2F0EC]">
                    {filmContributions.length}
                  </dd>
                </div>
              </dl>
            </div>

            {closingVisual ? (
              <div className="lg:col-span-6">
                <ImageReveal>
                  <MediaFrame media={closingVisual} className="aspect-[16/10] w-full" />
                </ImageReveal>
              </div>
            ) : null}
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}

export default LegacyPage;
