# Redesign Assumptions — KING: BEYOND THE CROWN

> **Transparency Note:** Browser connection to `https://bessinski.netlify.app/` failed (`DevToolsActivePort` not found / Chrome remote debugging inactive) and no `docs/reference/` screenshots or recordings exist in the repository. Per Stage 0 instructions, **no visual detail from the reference URL is presented as observed**. Every layout, spacing, typographic, and motion parameter below is an explicit design assumption derived from the prompt's 10 design principles and the existing KING design tokens (`src/styles/tokens.css`).

---

## 1. Layout & Pacing Assumptions

| Element | Assumed Implementation | Basis |
| --- | --- | --- |
| **Header Height & Padding** | `64px` (`h-16`) on mobile, `80px` (`h-20`) on desktop; horizontal padding `1.5rem` (`px-6`) on mobile to `3rem` (`px-12`) on desktop; transparent background with zero border until scrolled or overlay open. | Prompt principle #2 ("Almost no chrome. The header is only the KING wordmark and a MENU button.") |
| **Fixed Backdrop Layer** | `position: fixed; inset: 0; z-index: 0;` behind `<main>`, with a dark scrim (`rgba(8, 8, 8, 0.45)`–`0.65`), subtle desaturation (`saturate(0.85)`), vignette, and film grain. | Prompt principle #1 ("One image-led world... fixed background image... Content scrolls over it.") & Accessibility rule #4. |
| **Section Vertical Rhythm** | Generous vertical breathing room (`py-24 md:py-36`) without boxed cards, borders, or surface containers (`bg-[#151515]` boxes removed on homepage sections) so content reads as one continuous poster. | Prompt principle #1 ("not a stack of boxed sections"). |
| **Max Content Width** | Full-bleed edge-to-edge for oversized display titles and cover grids (`max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12`), narrower reading measure (`max-w-xl`–`max-w-2xl`) for bio/editorial paragraphs. | Existing `Container` + prompt principle #5 ("Contrast of scale"). |

---

## 2. Typography Scale Assumptions

All scales use fluid `clamp()` so oversized type holds at `360px`, `768px`, `1280px`, and `1920px` without horizontal overflow:

| Role | Font Family | Assumed `clamp()` Scale | Tracking / Leading |
| --- | --- | --- | --- |
| **Hero `KING` Wordmark** | `Anton` (`--font-hero`) | `clamp(5.25rem, 23vw, 20rem)` | `leading-[0.82]`, `tracking-[0.04em]` |
| **Stacked About Artist Name** | `Anton` (`--font-hero`) | `clamp(3.75rem, 15vw, 13rem)` | `leading-[0.85]`, `tracking-[0.02em]` |
| **Release List Oversized Titles** | `Bebas Neue` (`--font-display`) | `clamp(2.5rem, 8.5vw, 7.5rem)` | `leading-[0.9]`, `tracking-[0.04em]` |
| **Overlay Menu Links** | `Bebas Neue` (`--font-display`) | `clamp(2.25rem, 6vw, 4.75rem)` | `leading-[0.95]`, `tracking-[0.08em]` |
| **Section Eyebrows & Mono Metadata** | `IBM Plex Mono` (`--font-mono`) | `0.6875rem`–`0.75rem` (`11px`–`12px`) | `tracking-[0.22em]`, `uppercase` |
| **Bio & Editorial Copy** | `Manrope` (`--font-sans`) | `clamp(0.9375rem, 1.1vw, 1.125rem)` | `leading-relaxed` |

---

## 3. Component & Interaction Assumptions

1. **OverlayMenu:** Full-viewport (`fixed inset-0 z-50 bg-[#080808]/96 backdrop-blur-md`), 6 primary links (`Home`, `Journey`, `Discography`, `Visuals`, `Collaborations`, `Legacy`) + homepage section anchor links, social channels (`IG`, `YT`, `SP`), and an explicit `CLOSE` button in the top-right matching the header's `MENU` position.
2. **CoverGrid (Music Covers):** 2-column grid on mobile (`360px`), 3-column or 4-column grid on desktop (`1280px+`) using square `1:1` covers from `selectVerifiedReleases()` (only releases with `coverMediaId` or a clean typographic cover fallback if `coverMediaId === null`). Small `"PLAY"` mono label in the corner; restrained hover (`scale-[1.02]` on image + `"OPEN"` / `"PLAY"` label contrast shift).
3. **ReleaseTitleList:** Vertical editorial index of verified releases in huge `Bebas Neue` type with tiny `IBM Plex Mono` metadata beneath (`releaseDate`, `releaseType`, and `era`—credits/labels only if verified in data). Subtle opacity dim on non-hovered siblings on desktop hover.
4. **FeaturedVideo:** Single large `16:9` click-to-load YouTube facade using `EmbedFrame` (`vid-maan-meri-jaan` or the primary verified video in `src/data/videos.ts`), muted/no autoplay with sound, framed edge-to-edge within the editorial container.
5. **StackedAbout:** Giant stacked `KING` / `ARPAN KUMAR CHANDEL` display type paired with a concise verified bio block sourced from `chapters` (`ch-01-first-notes` through `ch-10-beyond-music`), plus a link to `/journey`.
6. **AnnouncementStrip:** Conditionally rendered **only** if a verified upcoming release exists in `src/data/releases.ts`. Currently **no** verified upcoming release exists (`ch-09-next-chapter` is `unverified`, and the latest verified release is `Monopoly Moves` `2024-08`), so this strip will **not render** in production until verified upcoming data is added.
7. **Motion Timing:** Slow, restrained transitions (`0.7s–0.95s`, `[0.22, 1, 0.36, 1]` cubic-bezier) for backdrop crossfade, image fade-in, text mask reveals, and overlay open/close. Under `prefers-reduced-motion: reduce`, all motion collapses to `0ms` / instant opacity.
