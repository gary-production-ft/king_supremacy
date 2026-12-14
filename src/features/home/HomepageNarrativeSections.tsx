import { ArrowRight } from 'lucide-react';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { MediaFrame } from '@/components/media/MediaFrame';
import { ImageReveal } from '@/components/motion/ImageReveal';
import { TextReveal } from '@/components/motion/TextReveal';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  chapters,
  getMediaById,
  selectVerifiedCollaborations,
  selectVerifiedMilestonesForChapter,
  selectVerifiedReleases,
  selectVerifiedTracksForRelease,
} from '@/data';
import { AlbumCard } from '@/features/music/AlbumCard';

function getVerifiedChapter(id: string) {
  const ch = chapters.find((c) => c.id === id);
  if (!ch || ch.verificationStatus !== 'verified' || ch.sourceIds.length === 0) return undefined;
  return ch;
}

/** Section 2 — The Beginning */
export function TheBeginningSection(): ReactElement | null {
  const chapter = getVerifiedChapter('ch-01-first-notes');
  const portrait = getMediaById('media-intro-portrait');
  if (!chapter) return null;

  return (
    <section
      id="the-beginning"
      aria-labelledby="beginning-heading"
      className="border-t border-[#BFC1C5]/15 bg-[#080808] py-24 md:py-32"
    >
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div className="space-y-6 lg:col-span-6">
          <TextReveal>
            <SectionHeading
              eyebrow={`02 · The Beginning (${chapter.timeframeLabel ?? 'Verified'})`}
              title={chapter.title}
              description={chapter.summary ?? undefined}
            />
          </TextReveal>
          <Link
            to={`/journey#${chapter.slug}`}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F2F0EC] hover:text-[#BFC1C5]"
          >
            <span>Explore Chapter 01</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#9E2028]" aria-hidden="true" />
          </Link>
        </div>

        {portrait ? (
          <div id="beginning-heading" className="lg:col-span-6">
            <ImageReveal>
              <MediaFrame media={portrait} className="aspect-[4/3] w-full" />
            </ImageReveal>
          </div>
        ) : null}
      </Container>
    </section>
  );
}

/** Section 3 — The Independent Beginning */
export function IndependentBeginningSection(): ReactElement | null {
  const chapter = getVerifiedChapter('ch-02-independent-beginning');
  const livePhoto = getMediaById('media-independent-live');
  const milestones = chapter ? selectVerifiedMilestonesForChapter(chapter.id) : [];
  if (!chapter) return null;

  return (
    <section
      aria-labelledby="independent-heading"
      className="border-t border-[#BFC1C5]/15 bg-[#151515]/45 py-24 md:py-32"
    >
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        {livePhoto ? (
          <div className="order-2 lg:order-1 lg:col-span-6">
            <ImageReveal>
              <MediaFrame media={livePhoto} className="aspect-[16/10] w-full" />
            </ImageReveal>
          </div>
        ) : null}

        <div id="independent-heading" className="order-1 space-y-6 lg:order-2 lg:col-span-6">
          <TextReveal>
            <SectionHeading
              eyebrow={`03 · Independent Beginning (${chapter.timeframeLabel ?? 'Verified'})`}
              title={chapter.title}
              description={chapter.summary ?? undefined}
            />
          </TextReveal>
          {milestones.length > 0 ? (
            <ul className="space-y-3 border-l border-[#9E2028] pl-4 text-sm text-[#BFC1C5]">
              {milestones.map((m) => (
                <li key={m.id}>
                  {m.dateLabel ? (
                    <span className="mr-2 font-mono text-xs text-[#F2F0EC]">{m.dateLabel}</span>
                  ) : null}
                  {m.headline}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

/** Section 4 — MTV Hustle */
export function MtvHustleSection(): ReactElement | null {
  const chapter = getVerifiedChapter('ch-03-hustle');
  const stagePhoto = getMediaById('media-hustle-stage');
  const milestones = chapter ? selectVerifiedMilestonesForChapter(chapter.id) : [];
  if (!chapter) return null;

  return (
    <section
      aria-labelledby="hustle-heading"
      className="border-t border-[#BFC1C5]/15 bg-[#080808] py-24 md:py-32"
    >
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div id="hustle-heading" className="space-y-6 lg:col-span-6">
          <TextReveal>
            <SectionHeading
              eyebrow={`04 · MTV Hustle (${chapter.timeframeLabel ?? '2019'})`}
              title="The National Breakthrough"
              description={chapter.summary ?? undefined}
            />
          </TextReveal>
          {milestones.map((m) => (
            <p key={m.id} className="border-l-2 border-[#9E2028] pl-4 text-sm text-[#BFC1C5]">
              {m.headline}
            </p>
          ))}
          <Link
            to={`/journey#${chapter.slug}`}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F2F0EC] hover:text-[#BFC1C5]"
          >
            <span>View Hustle Chapter</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#9E2028]" aria-hidden="true" />
          </Link>
        </div>

        {stagePhoto ? (
          <div className="lg:col-span-6">
            <ImageReveal>
              <MediaFrame media={stagePhoto} className="aspect-[3/2] w-full" />
            </ImageReveal>
          </div>
        ) : null}
      </Container>
    </section>
  );
}

/** Section 5 — Artistic Evolution */
export function ArtisticEvolutionSection(): ReactElement {
  const eraReleases = selectVerifiedReleases().filter((r) => r.releaseType === 'album');

  return (
    <section
      aria-labelledby="evolution-heading"
      className="border-t border-[#BFC1C5]/15 bg-[#151515]/35 py-24 md:py-32"
    >
      <Container>
        <TextReveal>
          <SectionHeading
            eyebrow="05 · Artistic Evolution"
            title="Five Studio Eras"
            description="Each era documented through verified release dates, canonical artwork, and featured tracks."
          />
        </TextReveal>

        <div id="evolution-heading" className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {eraReleases.map((release) => {
            const art = getMediaById(release.coverMediaId) ?? getMediaById('media-hero-portrait');
            const eraTracks = selectVerifiedTracksForRelease(release.id);
            return (
              <article
                key={release.id}
                className="flex flex-col justify-between border border-[#BFC1C5]/15 bg-[#080808] p-6"
              >
                <div className="space-y-4">
                  {art ? <MediaFrame media={art} className="aspect-square w-full" /> : null}
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#BFC1C5]">
                    <span>{release.era ?? release.releaseType}</span>
                    <span>{release.releaseDate ?? 'Verified'}</span>
                  </div>
                  <h3 className="font-display text-3xl tracking-wide text-[#F2F0EC]">
                    {release.title}
                  </h3>
                  {release.description ? (
                    <p className="text-sm text-[#BFC1C5]">{release.description}</p>
                  ) : null}
                  {eraTracks.length > 0 ? (
                    <p className="font-mono text-xs text-[#BFC1C5]">
                      Key tracks: {eraTracks.map((t) => t.title).join(' · ')}
                    </p>
                  ) : null}
                </div>

                <Link
                  to={`/album/${release.slug}`}
                  className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F2F0EC] hover:text-[#BFC1C5]"
                >
                  <span>Enter Era</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9E2028]" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/** Section 7 — Complete Discography Preview */
export function DiscographyPreviewSection(): ReactElement {
  const featured = selectVerifiedReleases().slice(0, 3);

  return (
    <section
      aria-labelledby="discography-preview-heading"
      className="border-t border-[#BFC1C5]/15 bg-[#080808] py-24 md:py-32"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="07 · Complete Discography"
            title="Albums, EPs & Collaborations"
            description="Canonical release records linked to primary sources and official Spotify streams."
          />
          <Link to="/discography">
            <Button variant="secondary">Enter the discography</Button>
          </Link>
        </div>

        <div
          id="discography-preview-heading"
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featured.map((release) => (
            <AlbumCard key={release.id} release={release} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/** Section 8 — Music & Video Archive Preview */
export function VisualArchivePreviewSection(): ReactElement {
  const liveMedia = getMediaById('media-visual-live');

  return (
    <section
      aria-labelledby="visual-preview-heading"
      className="border-t border-[#BFC1C5]/15 bg-[#151515]/40 py-24 md:py-32"
    >
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div id="visual-preview-heading" className="space-y-6 lg:col-span-6">
          <SectionHeading
            eyebrow="08 · Music & Video Archive"
            title="Visuals, Live Sets & Interviews"
            description="Official YouTube embeds loaded strictly on demand via privacy-enhanced click-to-load facades."
          />
          <Link to="/visuals">
            <Button variant="secondary">Open Visual Archive</Button>
          </Link>
        </div>
        {liveMedia ? (
          <div className="lg:col-span-6">
            <MediaFrame media={liveMedia} className="aspect-[16/10] w-full" />
          </div>
        ) : null}
      </Container>
    </section>
  );
}

/** Section 9 — Collaborations Preview */
export function CollaborationsPreviewSection(): ReactElement {
  const collabs = selectVerifiedCollaborations();
  const studioMedia = getMediaById('media-collab-studio');

  return (
    <section
      aria-labelledby="collab-preview-heading"
      className="border-t border-[#BFC1C5]/15 bg-[#080808] py-24 md:py-32"
    >
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        {studioMedia ? (
          <div className="order-2 lg:order-1 lg:col-span-6">
            <MediaFrame media={studioMedia} className="aspect-[16/9] w-full" />
          </div>
        ) : null}

        <div id="collab-preview-heading" className="order-1 space-y-6 lg:order-2 lg:col-span-6">
          <SectionHeading
            eyebrow="09 · Collaborations"
            title="Cross-Border & Film Credits"
            description="Verified studio collaborations and motion-picture playback contributions."
          />
          <ul className="divide-y divide-[#BFC1C5]/15 border-y border-[#BFC1C5]/15">
            {collabs.map((c) => (
              <li key={c.id} className="flex items-center justify-between py-3.5 text-sm">
                <span className="text-[#F2F0EC]">
                  {c.projectTitle} — <span className="text-[#BFC1C5]">{c.collaboratorName}</span>
                </span>
                <span className="font-mono text-xs text-[#BFC1C5]">{c.releaseDate ?? '—'}</span>
              </li>
            ))}
          </ul>
          <Link to="/collaborations">
            <Button variant="secondary">View Collaborations</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}

/** Section 10 — Legacy & Closing */
export function ClosingLegacySection(): ReactElement {
  const closingPortrait = getMediaById('media-closing-portrait');

  return (
    <section
      aria-labelledby="closing-legacy-heading"
      className="border-t border-[#BFC1C5]/15 bg-[#080808] py-24 md:py-36"
    >
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div className="space-y-6 lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#BFC1C5]">
            <span className="mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-[#9E2028] align-middle" />
            10 · Legacy &amp; Closing
          </p>
          <h2
            id="closing-legacy-heading"
            className="font-display text-5xl tracking-wide text-[#F2F0EC] md:text-7xl"
          >
            THE STORY DOESN&apos;T END HERE.
          </h2>
          <p className="text-base text-[#BFC1C5]">The next chapter is still being written.</p>
          <Link to="/legacy" className="inline-block pt-2">
            <Button variant="primary">Enter Legacy Chapter</Button>
          </Link>
        </div>

        {closingPortrait ? (
          <div className="lg:col-span-6">
            <ImageReveal>
              <MediaFrame media={closingPortrait} className="aspect-[3/2] w-full" />
            </ImageReveal>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
