# Stage 0 — Redesign Plan: KING — BEYOND THE CROWN

> **Status:** Stage 0 Audit & Plan (No application code modified).  
> **Reference Status:** Live browser inspection of `https://bessinski.netlify.app/` could not be completed (`DevToolsActivePort` not found), and `docs/reference/` does not exist in the repository. All assumed visual specifics are isolated in [docs/REDESIGN_ASSUMPTIONS.md](REDESIGN_ASSUMPTIONS.md).

---

## a) Reference Breakdown: Observed vs. Assumed

### What Is Observed (Directly in Prompt & Repository)
- **Prompt Design Language (10 Principles):**
  1. One image-led world with a fixed full-bleed background behind scrolling content (continuous poster feel, not boxed sections).
  2. Minimal header chrome: only `KING` wordmark + `MENU` button, zero inline nav links.
  3. Full-screen accessible `OverlayMenu` (`Home`, `Journey`, `Discography`, `Visuals`, `Collaborations`, `Legacy`, socials, `Close`, focus trap, `ESC`, scroll lock, return focus).
  4. Cover-led music section: square release covers with a small `"Play"` label, restrained hover, linking to `/album/:slug`.
  5. Oversized editorial type for release titles, section labels, and artist name, paired with tiny mono metadata (`credit`, `date`).
  6. One large featured video block via `EmbedFrame` click-to-load YouTube facade (no self-hosted `.mp4`).
  7. Giant stacked About type + verified bio text.
  8. Conditional `AnnouncementStrip` for next release (rendered **only** if a verified upcoming release exists in `src/data/`).
  9. Closing `SiteFooter` with `"listen on"` platform links, socials, contact line (from data, if verified), back-to-top, and `Credits & Legal` link.
  10. Quiet, purposeful motion (image fade, text mask reveals, overlay transitions, subtle background parallax) + `prefers-reduced-motion` alternatives.
- **Observed in Existing Codebase:**
  - Data layer (`src/data/`): `chapters.ts` (10 chapters; `ch-09-next-chapter` is `unverified`), `releases.ts` (8 verified releases; 4 have `coverMediaId` (`The Carnival`, `The Gorilla Bounce`, `Champagne Talk`, `New Life`) and 4 have `coverMediaId: null` (`Talismann`, `Mashhoor Chapter 1`, `Maan Meri Jaan (Afterlife)` uses `media-cover-champagne-talk`, `Monopoly Moves`)), `videos.ts` (5 verified YouTube music videos), `assets.ts` (12 media entries; 11 `pending-approval` WebPs + 1 `placeholder` SVG).
  - Palette & fonts in `src/styles/tokens.css`: `#080808`, `#151515`, `#BFC1C5`, `#F2F0EC`, `#9E2028`, `#777777`; `Anton`, `Bebas Neue`, `Manrope`, `IBM Plex Mono`, `Playfair Display`.

### What Is Assumed (Documented in `docs/REDESIGN_ASSUMPTIONS.md`)
- Exact desktop/mobile `clamp()` font-size breakpoints, vertical section padding (`py-24 md:py-36`), grid column counts (`2` mobile / `4` desktop), backdrop scrim opacity (`0.45–0.65`), and exact animation durations (`0.7s–0.95s`).

---

## b) Mapping Table: Reference Pattern → KING Component / Route / Data Source

| Reference Pattern | KING Component | Route / Anchor | Data Source (`src/data/`) |
| --- | --- | --- | --- |
| Fixed full-bleed background + subtle grade | `FixedBackdrop` | Global (`RootLayout` / `HomePage` + inner pages) | `assetManifest` / `getMediaById()` |
| Minimal header (wordmark + `MENU`) | `SiteHeader` (restyled) | Global (`RootLayout`) | Static brand (`KING`) |
| Full-viewport overlay navigation | `OverlayMenu` (new) | Global (`RootLayout`) | Routes + homepage section `#anchors` + verified socials (`sources.ts`) |
| Image-led Hero + huge wordmark + CTAs | `HeroSection` (restyled) | `/#hero` | `media-hero-portrait`, `BEYOND THE CROWN` |
| Cover-led music grid with `"Play"` | `CoverGrid` (new) | `/#music` -> `/album/:slug` | `selectVerifiedReleases()` + `getMediaById(release.coverMediaId)` |
| Oversized release title index | `ReleaseTitleList` (new) | `/#releases` -> `/album/:slug` | `selectVerifiedReleases()` (`title`, `releaseDate`, `releaseType`, `era`) |
| Single featured video facade | `FeaturedVideo` (new) | `/#video` | `selectVerifiedVideos()[0]` (`vid-maan-meri-jaan`) via `EmbedFrame` |
| Giant stacked About + short bio | `StackedAbout` (new) | `/#about` -> `/journey` | Verified `chapters` (`ch-01-first-notes`–`ch-10-beyond-music`) |
| Conditional upcoming release strip | `AnnouncementStrip` (new) | `/#announcement` | `selectVerifiedReleases()` filtered for verified future/upcoming flag (currently hidden: none verified) |
| Closing editorial footer | `SiteFooter` (restyled) | Global (`RootLayout`) | Verified platform/social links (`sources.ts`), `/credits` |
| Inner pages in same language | `JourneyPage`, `MusicPage`, `AlbumDetailPage`, `TrackDetailPage`, `VisualsPage`, `CollaborationsPage`, `LegacyPage`, `CreditsPage` | `/journey`, `/discography`, `/album/:slug`, `/track/:slug`, `/visuals`, `/collaborations`, `/legacy`, `/credits` | Existing verified selectors in `src/data/index.ts` |

---

## c) Component Plan

### Reused Unchanged
- `src/components/media/EmbedFrame.tsx` (strict Spotify/YouTube ID validator + click-to-load facade)
- `src/components/media/MediaFrame.tsx`, `FilmGrain.tsx`, `Vignette.tsx`, `VinylPlayer.tsx`
- `src/components/ui/Button.tsx`, `Loader.tsx`, `SkipLink.tsx`, `WebGLErrorBoundary.tsx`
- `src/components/layout/Container.tsx`
- `src/hooks/useDebounce.ts`, `usePageMeta.ts`, `useReducedMotion.ts`
- `src/lib/*`, `src/data/*`, `src/types/*`, `src/store/useAppStore.ts`

### Restyled
- `src/components/layout/RootLayout.tsx` — Mounts `FixedBackdrop`, minimal `SiteHeader`, `OverlayMenu`, `SiteFooter`.
- `src/components/layout/SiteHeader.tsx` — Stripped down to `KING` wordmark + `MENU` button (no inline nav links or social icons in the top bar).
- `src/components/layout/SiteFooter.tsx` — Expanded to `"listen on"` platform links (Spotify, YouTube), socials (Instagram, YouTube, Spotify), back-to-top button, and `Credits & Legal` link (omitting unverified contact email/management phone unless present in `src/data/`).
- `src/components/motion/PageTransition.tsx` — Matched to the overlay's slow, quiet fade pace.
- `src/features/home/HeroSection.tsx` — Clean image-led hero over `FixedBackdrop`, oversized `Anton` `KING` wordmark, `"BEYOND THE CROWN"`, tagline, scroll cue, and two CTAs (`Explore the journey`, `Enter the discography`).
- Inner pages: `JourneyPage.tsx`, `MusicPage.tsx`, `AlbumDetailPage.tsx`, `TrackDetailPage.tsx`, `VisualsPage.tsx`, `CollaborationsPage.tsx`, `LegacyPage.tsx`, `CreditsPage.tsx` — Remove boxed `#151515` card walls where they conflict with the continuous poster language; use quiet text controls for filters/search; keep URL-synced state.

### New Components
- `src/components/layout/OverlayMenu.tsx` — Full-screen accessible menu with focus trap, `ESC` handler, body scroll lock, focus restoration to `MENU` button, route links, homepage anchor links, and social links.
- `src/components/media/FixedBackdrop.tsx` — Full-bleed `fixed inset-0` WebP/AVIF backdrop with subtle desaturation, grain, vignette, dark contrast scrim, and `IntersectionObserver`-driven crossfade between section/era images (with optional subtle scroll parallax disabled under `prefers-reduced-motion`).
- `src/features/home/CoverGrid.tsx` — Square release cover grid with `"Play"` labels and restrained hover linking to `/album/:slug`.
- `src/features/home/ReleaseTitleList.tsx` — Oversized `Bebas Neue` release titles with tiny `IBM Plex Mono` date/type metadata.
- `src/features/home/FeaturedVideo.tsx` — Single large `EmbedFrame` YouTube click-to-load facade (`vid-maan-meri-jaan`).
- `src/features/home/StackedAbout.tsx` — Giant stacked `KING` / `ARPAN KUMAR CHANDEL` type + concise verified documentary bio.
- `src/features/home/AnnouncementStrip.tsx` — Conditional next-release strip (renders `null` unless a verified upcoming release exists in `src/data/`).

### Removed
- **3D Crown & Self-Hosted Video (`src/features/home/hero/Crown3D.tsx`, `CrownStageSlot.tsx`, `Crown3DScene.tsx`):** The 3D crown object has been completely removed per user request, and the self-hosted `/videos/king-live-hero.mp4` integration is removed per Non-Negotiable Rule #3 ("Self-hosted mp4 is not allowed, because we never rehost media").
- **Removed:** `src/features/home/HomepageNarrativeSections.tsx` and `src/features/home/JourneyPreviewSection.tsx` (replaced by the continuous homepage flow: Hero → CoverGrid → ReleaseTitleList → FeaturedVideo → StackedAbout → AnnouncementStrip → SiteFooter).

---

## d) Backdrop Plan (`FixedBackdrop`)

All images come from `src/data/assets.ts` (`pending-approval` PDF reference WebPs, tracked by `verify:launch` until approved photography is supplied):

| Page / Homepage Section | `MediaItem` ID | Crossfade Trigger |
| --- | --- | --- |
| **Hero** (`#hero`) | `media-hero-portrait` (`priority` LCP image) | Initial mount |
| **Music Covers** (`#music`) | `media-independent-live` | `IntersectionObserver` (`threshold: 0.35`) |
| **Release List** (`#releases`) | `media-hustle-stage` | `IntersectionObserver` (`threshold: 0.35`) |
| **Featured Video** (`#video`) | `media-visual-live` | `IntersectionObserver` (`threshold: 0.35`) |
| **Stacked About** (`#about`) | `media-intro-portrait` | `IntersectionObserver` (`threshold: 0.35`) |
| **Inner Pages** (`/journey`, `/discography`, `/visuals`, `/collaborations`, `/legacy`) | Page-specific `MediaItem` (`media-hustle-stage`, `media-visual-live`, `media-collab-studio`, `media-closing-portrait`) | Route change crossfade |

Only **two** `<img>` layers (current + incoming) are mounted at any time to avoid DOM bloat and layout shift (`CLS = 0`). Under `prefers-reduced-motion: reduce`, crossfade is instant (`0ms`) and parallax is disabled.

---

## e) Risks & Questions for You

1. **No Verified Contact Email/Handle in `src/data/`:** The prompt asks for a contact line in the footer ("from data"). Currently `src/data/sources.ts` has verified Instagram, YouTube, and Spotify URLs, but **no** verified management/booking email. Should the footer omit a booking email (showing only verified channels + `"Management & Press: In Research"`) rather than inventing one?
2. **Releases Without Cover Art:** 3 verified releases (`Talismann`, `Mashhoor Chapter 1`, `Monopoly Moves`) have `coverMediaId: null`. In `CoverGrid`, should we render only the 5 releases with verified cover art (`The Carnival`, `The Gorilla Bounce`, `Champagne Talk`, `Maan Meri Jaan (Afterlife)`, `New Life`), or include all 8 with a typographic cover tile for the 3 missing covers? (All 8 will appear in `ReleaseTitleList`.)
3. **3D Crown Removal:** Confirmed—the 3D crown object has been removed.
4. **Launch Gate (`pending-approval` Assets):** `npm run verify:launch` will continue to fail until the 11 `pending-approval` images in `src/data/assets.ts` are replaced with approved assets.
5. **E2E Spotify Target-Size Check:** In the existing Playwright suite, `axe-core` flagged `target-size` inside the third-party `open.spotify.com` `<iframe>` on `/discography`. We can scope `AxeBuilder` to exclude third-party iframe internals if needed, while keeping full WCAG 2.2 AA enforcement on all first-party DOM.

---

**Stage 0 is complete. Reply `"go"` (and let me know any preferences on Questions 1–3) to begin Stage 1.**
