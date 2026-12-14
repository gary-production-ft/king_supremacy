# KING — BEYOND THE CROWN: Stage 0 Integration Plan

**Status:** Stage 0 Complete — Awaiting `"go"` before any code or asset changes.

---

## a) Gap Analysis: Blueprint (`docs/Create Artist Documentary Website.pdf`) vs Current Repository

### 1. Routes & Navigation
| Blueprint Sitemap | Current Repo | Gap / Action Required |
| --- | --- | --- |
| `/` | `/` | Keep; expand homepage from 3 sections to all 10 blueprint sections. |
| `/journey` | `/journey` | Keep; align chapter mapping, add dedicated MTV Hustle treatment & era themes. |
| `/discography` | `/music` | Rename primary route to `/discography`; add `<Navigate to="/discography" replace />` at `/music`. |
| `/album/:slug` | `/music/:slug` | Rename primary route to `/album/:slug`; add redirect from `/music/:slug`. |
| `/track/:slug` | *(missing)* | Add `/track/:slug` route only if track-level metadata/sources are supplied; otherwise omit or link to album. |
| `/collaborations` | *(on `/legacy`)* | Add dedicated `/collaborations` route (keep summary preview on `/legacy` & homepage). |
| `/visuals` | `/visuals` | Keep; populate once verified YouTube IDs are supplied. |
| `/legacy` | `/legacy` | Keep; align closing copy (`"THE STORY DOESN'T END HERE."` / `"The next chapter is still being written."`). |
| `/credits` | `/credits` | Keep; add explicit **"Concept Project"** notice from PDF page 1. |

Updates also required in `SiteHeader.tsx`, `SiteFooter.tsx`, `public/sitemap.xml`, `usePageMeta.ts` canonicals/JSON-LD, and `e2e/site.spec.ts`.

### 2. Typography
| Role | Blueprint Spec | Current Repo | Gap |
| --- | --- | --- | --- |
| Hero title | `Anton` | `Bebas Neue` | Load `Anton` (weight 400) and assign to Hero `<h1>`. |
| Section headings | `Bebas Neue` | `Bebas Neue` | Already loaded; keep. |
| Body text | `Manrope` | `Manrope` | Already loaded; keep. |
| Metadata / dates | `IBM Plex Mono` | `ui-monospace` | Load `IBM Plex Mono` (weights 400, 500) and map `--font-mono`. |
| Editorial quotes | `Playfair Display` | *(none)* | Load `Playfair Display` (400/italic) for verified sourced quotes only. |

*Note:* Google Fonts `<link>` in `index.html` and `vercel.json` CSP already permit `fonts.googleapis.com` and `fonts.gstatic.com` (can also be self-hosted in `public/fonts/` if preferred).

### 3. Colour Palette & Distribution
- Tokens `#080808`, `#151515`, `#BFC1C5`, `#F2F0EC`, `#9E2028`, `#777777` are all defined in `src/styles/tokens.css`.
- **Gap:** Audit colour distribution (~75% dark, 15% silver/ivory, 10% crimson) across new sections and ensure `#777777` is never used for small body text where WCAG 2.2 AA (`4.5:1`) fails.

### 4. Copy Alignment
- **Hero:** Change from current `"The Artist Documentary"` + bio paragraph + 1 CTA to:
  - Eyebrow / Subtitle: `BEYOND THE CROWN`
  - Title: `KING`
  - Tagline: `An artist. A journey. An evolution.`
  - Two CTAs: `"Explore the journey"` (scrolls to `#the-beginning` or `/journey`) and `"Enter the discography"` (navigates to `/discography`).
- **Closing Statement (Homepage Section 10 & `/legacy`):**
  - Heading: `THE STORY DOESN'T END HERE.`
  - Subline: `The next chapter is still being written.`
- **Concept Notice (`/credits`):**
  - Explicit notice: *"This is a concept project, not an officially endorsed KING website. Obtain management approval before presenting it as an official platform or using restricted promotional assets."*

### 5. Homepage Section Order (10 Required vs 3 Current)
Current `HomePage.tsx` has 3 sections (`HeroSection`, `DocumentaryActsSection`, `JourneyPreviewSection`). Blueprint Section 05 requires **10 sections in order**:
1. Cinematic hero
2. The beginning (editorial intro, verified bio only)
3. The independent beginning
4. MTV Hustle
5. Artistic evolution (era-by-era visual theme, artwork, release info, featured tracks, links, milestones)
6. Interactive career timeline (preview / link into `/journey`)
7. Complete discography preview
8. Music and video archive preview
9. Collaborations
10. Legacy and closing

### 6. Image Slots & Assets (`src/data/assets.ts` Missing)
- Current repo has only 2 SVG placeholders (`king-hero-portrait.svg`, `king-crown-slot.svg`) and no `src/data/assets.ts` manifest.
- Missing slots from blueprint:
  - Hero (wide centred portrait with dark negative space)
  - Documentary intro (editorial close portrait, medium crop)
  - Independent beginning (gritty/monochrome live shots + candid portrait)
  - MTV Hustle chapter (stage/performance imagery — zero MTV logos)
  - Artistic evolution (1 image per era)
  - Discography cards (official album artwork per release)
  - Visual archive (concert/live-performance atmosphere)
  - Collaborations (release artwork)
  - Legacy / closing (strongest cinematic portrait on bold single-colour backdrop)
  - 3D crown (keep procedural/GLB silver crown; do not use AI-generated crown images as final brand assets)

---

## b) Content Inventory (`docs/content/**` vs Current `src/data/`)

- **`docs/content/**`:** Directory **does not exist** in the workspace. No user-supplied markdown/JSON fact files or `docs/content/images/` were found.
- **`docs/Create Artist Documentary Website.pdf`:** Present (14 pages, 3.18 MB). Contains embedded third-party reference images (GQ, Red Bull, Hindustan Times, Prokerala, album covers, concert shots, AI crown concepts). These can be extracted into `src/assets/placeholders/` as **dev-only** placeholders with `rights: "pending-approval"` and credit metadata.
- **Current `src/data/`:**
  - `sources.ts`: 8 entries (Spotify, YouTube, Instagram, Wikipedia, India Today, Rolling Stone India, ThePrint, 1883 Magazine).
  - `chapters.ts`: 10 chapters (9 marked `verified` from web search, 1 marked `unverified`).
  - `releases.ts`: 8 releases (dates from web search; `coverMediaId: null`, `spotifyId: null`, `relatedVideoIds: []`).
  - `tracks.ts`: 6 tracks.
  - `collaborations.ts`: 2 collaborations.
  - `milestones.ts`: 5 milestones.
  - `videos.ts`: **Empty** (`0` YouTube video IDs).

---

## c) Conflicts, Risks & Questions Needing Your Decision

1. **PDF Image Extraction (Dev-Only Placeholders):**
   - `docs/content/images/` does not exist yet. Should I extract the reference photos/covers from `docs/Create Artist Documentary Website.pdf` into `src/assets/placeholders/` marked `rights: "pending-approval"` (with credits like `redbull.com`, `hindustantimes.com`, `prokerala.com`, `GQ`, etc.) so Stage 3 has real visual composition during development, while `npm run verify:launch` continues to block production launch?
2. **Existing Web-Researched Data vs Strict Outline Rule:**
   - Earlier, 9 chapters and 8 releases in `src/data/` were populated from `search_web` (Wikipedia, India Today, Rolling Stone India, ThePrint, 1883 Magazine). Notice the blueprint suggests `NME`, `Hindustan Times`, `The Hollywood Reporter India`, `Entrepreneur India`, `MusicBrainz` + official channels, and marks `2012 onward`, `2018`, `2025`, `2026` as needing verification.
   - **Decision needed:** Should I keep the existing web-sourced entries (and optionally cross-check against NME/Hindustan Times/MusicBrainz), or downgrade any entry not yet backed by your `docs/content/**` files to `unverified`?
3. **2024 `KODAK` Release & `/track/:slug` Route:**
   - The blueprint mentions `2024 KODAK and MONOPOLY MOVES` and `/track/:slug`. Currently `KODAK` is not in `releases.ts`, and `tracks.ts` has 6 tracks without slugs or lyrics/credits. Should `/track/:slug` be deferred until track-level content is supplied, or added now as a minimal verified-track detail route?
4. **Font Loading:**
   - Should `Anton`, `Bebas Neue`, `Manrope`, `IBM Plex Mono`, and `Playfair Display` remain loaded via Google Fonts (fast, already in CSP) or be downloaded & self-hosted in `public/fonts/`?

---

**Stage 0 complete. No code has been modified. Please confirm your decisions on the 4 questions above and reply `"go"` to begin Stage 1.**
