import { ExternalLink } from 'lucide-react';
import type { ReactElement } from 'react';
import { Container } from '@/components/layout/Container';
import { PageTransition } from '@/components/motion/PageTransition';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { documentaryDataset } from '@/data';
import { usePageMeta } from '@/hooks/usePageMeta';

export function CreditsPage(): ReactElement {
  usePageMeta({
    title: 'Credits & Legal — KING Documentary',
    description:
      'Attribution for imagery rights, music platform embeds, and primary-source archival citations.',
    path: '/credits',
  });

  return (
    <PageTransition>
      <section className="bg-[#080808] py-28 md:py-36">
        <Container className="space-y-16">
          <SectionHeading
            eyebrow="Attribution & Legal"
            title="Credits, Rights & Sources"
            description="Every media asset, platform integration, and factual citation is accounted for below."
          />

          <div
            role="note"
            className="border-l-2 border-[#9E2028] bg-[#151515] p-6 text-sm leading-relaxed text-[#BFC1C5]"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F2F0EC]">
              Concept Project Notice
            </p>
            <p className="mt-2">
              This is a concept project, not an officially endorsed KING website. Obtain management
              approval before presenting it as an official platform or using restricted promotional
              assets.
            </p>
          </div>

          {/* Media Rights Ledger */}
          <section aria-labelledby="media-rights-heading" className="space-y-4">
            <h2
              id="media-rights-heading"
              className="font-mono text-xs uppercase tracking-[0.24em] text-[#BFC1C5]"
            >
              Media &amp; Visual Assets
            </h2>
            <ul className="divide-y divide-[#BFC1C5]/12 border-y border-[#BFC1C5]/12">
              {documentaryDataset.mediaItems.map((media) => (
                <li
                  key={media.id}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm text-[#F2F0EC]">{media.alt}</p>
                    <p className="font-mono text-xs text-[#BFC1C5]/70">{media.rightsHolder}</p>
                  </div>
                  <span className="self-start border border-[#BFC1C5]/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#BFC1C5] sm:self-center">
                    {media.rights}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Platform Integrations */}
          <section aria-labelledby="platform-credits-heading" className="space-y-4">
            <h2
              id="platform-credits-heading"
              className="font-mono text-xs uppercase tracking-[0.24em] text-[#BFC1C5]"
            >
              Platform Integrations
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#BFC1C5]">
              Audio and video previews are streamed strictly through official, privacy-enhanced
              platform embeds (Spotify Web Embeds via <code className="text-[#F2F0EC]">open.spotify.com</code>{' '}
              and YouTube via <code className="text-[#F2F0EC]">www.youtube-nocookie.com</code>). No
              third-party audio or video is downloaded or rehosted.
            </p>
          </section>

          {/* Primary Sources */}
          <section aria-labelledby="source-citations-heading" className="space-y-4">
            <h2
              id="source-citations-heading"
              className="font-mono text-xs uppercase tracking-[0.24em] text-[#BFC1C5]"
            >
              Primary Sources ({documentaryDataset.sources.length})
            </h2>
            {documentaryDataset.sources.length > 0 ? (
              <ul className="divide-y divide-[#BFC1C5]/12 border-y border-[#BFC1C5]/12">
                {documentaryDataset.sources.map((src) => (
                  <li key={src.id} className="flex items-center justify-between gap-4 py-4">
                    <div>
                      <p className="text-sm text-[#F2F0EC]">{src.title}</p>
                      <p className="font-mono text-xs text-[#BFC1C5]/70">
                        {src.publisher} · Accessed {src.accessedAt}
                      </p>
                    </div>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.16em] text-[#BFC1C5] hover:text-[#F2F0EC]"
                    >
                      <span>Reference</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="font-mono text-xs text-[#BFC1C5]/70">
                No verified primary sources have been added to the registry yet.
              </p>
            )}
          </section>
        </Container>
      </section>
    </PageTransition>
  );
}

export default CreditsPage;
