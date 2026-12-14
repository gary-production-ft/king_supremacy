import { ExternalLink } from 'lucide-react';
import { useMemo, type ReactElement } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { EmbedFrame } from '@/components/media/EmbedFrame';
import { PageTransition } from '@/components/motion/PageTransition';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getMediaById, selectVerifiedVideos } from '@/data';
import { usePageMeta } from '@/hooks/usePageMeta';
import { cn } from '@/lib/cn';
import type { VideoCategory } from '@/types/content';

const CATEGORY_TABS: ReadonlyArray<{ value: 'all' | VideoCategory; label: string }> = [
  { value: 'all', label: 'All Visuals' },
  { value: 'music-video', label: 'Music Videos' },
  { value: 'live-performance', label: 'Live Performances' },
  { value: 'interview', label: 'Interviews' },
  { value: 'behind-the-scenes', label: 'Behind the Scenes' },
  { value: 'documentary', label: 'Documentary' },
];

function isValidCategory(value: string | null): value is 'all' | VideoCategory {
  return CATEGORY_TABS.some((tab) => tab.value === value);
}

export function VisualsPage(): ReactElement {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get('category');
  const activeCategory: 'all' | VideoCategory = isValidCategory(rawCategory)
    ? rawCategory
    : 'all';

  const verifiedVideos = useMemo(() => selectVerifiedVideos(), []);

  usePageMeta({
    title: 'Visuals & Films — KING — BEYOND THE CROWN',
    description: 'Verified music videos, live performances, interviews, and documentary reels.',
    path: '/visuals',
    jsonLd:
      verifiedVideos.length > 0
        ? {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: verifiedVideos.map((v, index) => ({
              '@type': 'VideoObject',
              position: index + 1,
              name: v.title,
              uploadDate: v.releaseDate ?? undefined,
              embedUrl: `https://www.youtube-nocookie.com/embed/${v.youtubeId}`,
            })),
          }
        : null,
  });

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: verifiedVideos.length };
    for (const v of verifiedVideos) {
      counts[v.category] = (counts[v.category] ?? 0) + 1;
    }
    return counts;
  }, [verifiedVideos]);

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'all') return verifiedVideos;
    return verifiedVideos.filter((v) => v.category === activeCategory);
  }, [activeCategory, verifiedVideos]);

  const handleCategoryChange = (value: 'all' | VideoCategory): void => {
    if (value === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: value });
    }
  };

  return (
    <PageTransition>
      <section className="bg-[#080808] py-28 md:py-36">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Media Library"
              title="Visuals & Films"
              description="Official video references loaded strictly on demand via privacy-enhanced embeds. No unverified or rehosted media."
            />
            <a
              href="https://www.youtube.com/channel/UCrtOnzd9dWH9lXTAB-64Hfg"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0"
            >
              <Button variant="secondary">
                <span>Official YouTube Channel</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#9E2028]" aria-hidden="true" />
              </Button>
            </a>
          </div>

          {/* Category Filter */}
          <div
            role="tablist"
            aria-label="Video categories"
            className="mt-10 flex flex-wrap gap-2 border-y border-[#BFC1C5]/15 py-4"
          >
            {CATEGORY_TABS.map((tab) => {
              const selected = tab.value === activeCategory;
              const count = categoryCounts[tab.value] ?? 0;
              return (
                <button
                  key={tab.value}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => {
                    handleCategoryChange(tab.value);
                  }}
                  className={cn(
                    'min-h-10 border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer',
                    selected
                      ? 'border-[#9E2028] bg-[#151515] text-[#F2F0EC]'
                      : 'border-[#BFC1C5]/15 bg-transparent text-[#BFC1C5] hover:border-[#BFC1C5]/40 hover:text-[#F2F0EC]',
                  )}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>

          {filteredVideos.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {filteredVideos.map((video) => (
                <article
                  key={video.id}
                  className="flex flex-col justify-between space-y-4 border border-[#BFC1C5]/15 bg-[#151515] p-5"
                >
                  <EmbedFrame
                    platform="youtube"
                    id={video.youtubeId}
                    title={video.title}
                    thumbnail={getMediaById(video.thumbnailMediaId)}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#BFC1C5]/12 pt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#BFC1C5]">
                    <span>{video.category.replace(/-/g, ' ')}</span>
                    <div className="flex items-center gap-4">
                      {video.releaseDate ? <span>{video.releaseDate}</span> : null}
                      <a
                        href={video.officialSourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#F2F0EC] hover:text-[#BFC1C5]"
                      >
                        <span>Source</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-12 border border-[#BFC1C5]/15 bg-[#151515] p-10 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#F2F0EC]">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#9E2028] align-middle" />
                Category In Research
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm text-[#BFC1C5]">
                No verified video entries are published in this category yet. View all verified
                official music videos or visit KING&apos;s official YouTube channel.
              </p>
              <div className="mt-6">
                <Button
                  variant="secondary"
                  onClick={() => {
                    handleCategoryChange('all');
                  }}
                >
                  Show All Visuals ({verifiedVideos.length})
                </Button>
              </div>
            </div>
          )}
        </Container>
      </section>
    </PageTransition>
  );
}

export default VisualsPage;
