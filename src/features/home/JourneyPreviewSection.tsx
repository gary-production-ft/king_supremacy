import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { TextReveal } from '@/components/motion/TextReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { selectChapterOutline } from '@/data';

export function JourneyPreviewSection(): ReactElement {
  const chapterOutline = selectChapterOutline();

  return (
    <section
      id="journey-preview"
      aria-labelledby="journey-outline-heading"
      className="border-t border-[#BFC1C5]/15 bg-[#080808] py-24 md:py-32"
    >
      <Container>
        <TextReveal>
          <SectionHeading
            eyebrow="06 · Interactive Career Timeline"
            title="Ten Chapters — Chronological Spine"
            description="Select any chapter to enter the horizontal documentary timeline. Unverified chapters remain in research."
          />
        </TextReveal>

        <ol
          id="journey-outline-heading"
          className="mt-14 grid grid-cols-1 border-t border-[#BFC1C5]/15 sm:grid-cols-2 lg:grid-cols-5"
        >
          {chapterOutline.map((chapter) => (
            <li
              key={chapter.id}
              className="border-b border-[#BFC1C5]/15 bg-[#080808] transition-colors hover:bg-[#151515] sm:border-r sm:last:border-r-0"
            >
              <Link
                to={`/journey#${chapter.slug}`}
                className="flex h-full flex-col justify-between gap-6 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="border-l-2 border-[#9E2028] pl-2 font-mono text-xs tracking-[0.2em] text-[#F2F0EC]">
                    {String(chapter.order).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#BFC1C5]">
                    {chapter.verificationStatus}
                  </span>
                </div>
                <h3 className="font-display text-xl tracking-wide text-[#F2F0EC]">
                  {chapter.title}
                </h3>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
