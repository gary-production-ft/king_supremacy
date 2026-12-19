<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/banner.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/readme/banner.svg" />
  <img src="docs/readme/banner.svg" alt="KING — BEYOND THE CROWN" width="100%" />
</picture>

<br />

### *An artist. A journey. An evolution.*

A dark, restrained, source-backed interactive documentary exploring the career and sonic evolution of **KING (Arpan Kumar Chandel)**.

<p>
  <img src="https://img.shields.io/badge/React-19-080808?style=for-the-badge&logo=react&logoColor=F2F0EC" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-7-080808?style=for-the-badge&logo=vite&logoColor=F2F0EC" alt="Vite 7" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-080808?style=for-the-badge&logo=typescript&logoColor=F2F0EC" alt="TypeScript 5.7" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-080808?style=for-the-badge&logo=tailwindcss&logoColor=F2F0EC" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Three.js-R3F-080808?style=for-the-badge&logo=threedotjs&logoColor=F2F0EC" alt="Three.js R3F" />
  <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-080808?style=for-the-badge" alt="GSAP ScrollTrigger" />
  <img src="https://img.shields.io/badge/Vercel-Ready-9E2028?style=for-the-badge&logo=vercel&logoColor=F2F0EC" alt="Vercel Ready" />
</p>

<p>
  <a href="#overview">Overview</a> &nbsp;·&nbsp;
  <a href="#interactive-route-explorer">Routes</a> &nbsp;·&nbsp;
  <a href="#architecture">Architecture</a> &nbsp;·&nbsp;
  <a href="#key-flows">Key Flows</a> &nbsp;·&nbsp;
  <a href="#design-system">Design System</a> &nbsp;·&nbsp;
  <a href="#getting-started">Quick Start</a> &nbsp;·&nbsp;
  <a href="#deployment">Deploy</a>
</p>

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fgary-production-ft%2Fking_supremacy)

</div>

> **Concept Project Notice:** This is a concept project and is **not** an officially endorsed KING website. Artist management approval and licensed visual assets are required before presenting this as an official platform or deploying publicly. *Screenshots coming after asset approval.*

---

## Table of Contents

- [1. Overview](#overview)
- [2. Tech Stack](#tech-stack)
- [3. Architecture](#architecture)
- [4. Key Flows](#key-flows)
- [5. Design System](#design-system)
- [6. Content Integrity and Rights](#content-integrity-and-rights)
- [7. Performance, Accessibility and SEO](#performance-accessibility-and-seo)
- [8. Getting Started](#getting-started)
- [9. Scripts Table](#scripts-table)
- [10. Deployment](#deployment)
- [11. Roadmap and Status](#roadmap-and-status)
- [12. Credits, Legal and License](#credits-legal-and-license)

---

## Overview

**KING — BEYOND THE CROWN** is a frontend-only interactive artist documentary built as an editorial film-studio archive rather than a conventional streaming clone or promotional landing page. Every factual claim, release date, track, milestone, and collaboration in the UI traces back to a typed `sources` registry, while unverified items render in an explicit `"In Research"` state.

### Highlights

- **10-Section Cinematic Homepage:** Opens with a full-screen live concert video hero and 3D refractive optical-glass `KING` wordmark (`MeshTransmissionMaterial`), followed by *The Beginning*, *The Independent Beginning*, *MTV Hustle*, *Artistic Evolution*, *Interactive Career Timeline* preview, *Complete Discography* preview, *Music & Video Archive* preview, *Collaborations*, and *Legacy & Closing*.
- **Pinned Horizontal Documentary Timeline (`/journey`):** GSAP `ScrollTrigger` horizontal scroll on desktop (`>= 1024px`) with `#slug` hash deep links, transitioning to a vertical editorial layout on mobile/tablet and `prefers-reduced-motion`.
- **Discography Archive (`/discography`, `/album/:slug`, `/track/:slug`):** Diacritics-safe debounced search across album and track titles, URL-synced year/format filters, an interactive CSS-rotated vinyl deck, and canonical release records.
- **Validated Media Embeds (`/visuals`):** Strict `EmbedFrame` builder accepting only `open.spotify.com` and `www.youtube-nocookie.com` with ID regex validation and click-to-load YouTube facades.
- **Unified WebGL Hero Stage:** Single lazy-loaded React Three Fiber + Drei `<Canvas>` (`HeroWebGLStage`) rendering the beveled 3D refractive glass `KING` typography (`GlassKing3D`), synchronized with `THREE.VideoTexture` / poster fallback, `IntersectionObserver`, tab-visibility pause, GPU disposal, and SVG/static fallbacks.
- **Build & Launch Gates:** `verify:data` enforces source citations on every verified entity; `verify:launch` blocks production release while any `pending-approval`, `placeholder`, or `unverified` item remains.

---

## Interactive Route Explorer

<details>
<summary><b>01 /</b> <code>/</code> — Cinematic Documentary Opening & 10-Chapter Narrative</summary>

- Full-screen hero with `HeroVideoBackground`, refractive 3D glass `KING` wordmark (`HeroWebGLStage`), and dual CTAs (`Explore the journey`, `Enter the discography`).
- Scroll-driven narrative sections spanning early independent hustle through *Champagne Talk*, *New Life*, and *Monopoly Moves*.

</details>

<details>
<summary><b>02 /</b> <code>/journey</code> — Pinned Horizontal Career Timeline</summary>

- Desktop GSAP `ScrollTrigger` horizontal chapter progression with `#slug` hash deep-linking.
- Automatic vertical editorial fallback on mobile/tablet and `prefers-reduced-motion`.

</details>

<details>
<summary><b>03 /</b> <code>/discography</code> · <code>/album/:slug</code> · <code>/track/:slug</code> — Music Archive & Vinyl Deck</summary>

- Debounced, NFD-diacritics-normalized search + URL-synced `?year=` and `?format=` filters.
- Interactive `VinylPlayer` + verified tracklists and Spotify embeds.

</details>

<details>
<summary><b>04 /</b> <code>/visuals</code> · <code>/collaborations</code> · <code>/legacy</code> · <code>/credits</code> — Media, Collabs & Attribution</summary>

- Click-to-load YouTube facades (`EmbedFrame`), cross-border collaboration records, closing legacy chapter, and full runtime citation ledger on `/credits`.

</details>

---

## Tech Stack

| Layer | Technology | Why It Is Used |
| --- | --- | --- |
| UI Runtime | React 19 + TypeScript 5.7 | Strict typed component architecture (`noUncheckedIndexedAccess`, `noImplicitOverride`) |
| Build & Dev | Vite 7 + `@tailwindcss/vite` | Fast HMR, route-level code splitting, and manual vendor chunking |
| Routing | React Router 7 | Lazy route boundaries, layout wrapper, redirects, and URL-synced filters |
| Styling | Tailwind CSS 4 + CSS Variables | Single design-token source of truth in `src/styles/tokens.css` |
| State | Zustand 5 | Minimal global UI state (scroll header state, mobile drawer, active chapter) |
| UI Motion | Framer Motion 12 | Mount, route (`PageTransition`), and hero reveal transitions with `MotionConfig` |
| Scroll Motion | GSAP + ScrollTrigger | Scroll-pinned horizontal `/journey` timeline and `ParallaxImage` scrubbing |
| 3D Stage | Three.js + React Three Fiber + Drei | Hero refractive optical-glass `KING` wordmark in an isolated async chunk |
| Icons | Lucide React | Minimal UI icons (menu, close, play/pause, external link, arrows) |
| QA & Tests | Vitest + Playwright + axe-core | Unit tests for validators/filters, E2E routing tests, and WCAG 2.2 AA scans |

---

## Architecture

### System Architecture

The browser loads the Vite SPA shell from Vercel's CDN, splits routes and heavy libraries (`three-vendor`, `gsap-vendor`, `motion-vendor`) into separate chunks, and enforces strict external embed boundaries.

```mermaid
flowchart LR
  User["Visitor Browser"] --> CDN["Vercel Edge CDN"]
  CDN --> App["Vite React SPA"]
  App --> Router["React Router 7"]
  Router --> Features["Feature Pages"]
  Features --> DS["Design System & Motion"]
  Features --> Data["Typed Data Layer (src/data)"]
  Features --> Glass["Async 3D Chunk (R3F + Three.js)"]
  Features --> Embed["Validated EmbedFrame"]
  Embed --> Spotify["open.spotify.com"]
  Embed --> YouTube["www.youtube-nocookie.com"]

  classDef ui fill:#151515,stroke:#BFC1C5,color:#F2F0EC;
  classDef data fill:#1f1a1b,stroke:#9E2028,color:#F2F0EC;
  classDef ext fill:#262626,stroke:#777777,color:#F2F0EC;

  class App,Router,Features,DS,Glass,Embed ui;
  class Data data;
  class User,CDN,Spotify,YouTube ext;
```

### Route Map

Every primary route is lazy-loaded inside `RootLayout` via `Suspense` and `Loader`. Legacy `/music` paths redirect cleanly so existing links do not break.

```mermaid
flowchart TD
  Root["RootLayout (Header, Main, Footer)"] --> Home["/ (HomePage)"]
  Root --> Journey["/journey (JourneyPage)"]
  Root --> Disco["/discography (MusicPage)"]
  Root --> Album["/album/:slug (AlbumDetailPage)"]
  Root --> Track["/track/:slug (TrackDetailPage)"]
  Root --> Collab["/collaborations (CollaborationsPage)"]
  Root --> Visuals["/visuals (VisualsPage)"]
  Root --> Legacy["/legacy (LegacyPage)"]
  Root --> Credits["/credits (CreditsPage)"]
  Root --> OldMusic["/music -> Redirect /discography"]
  Root --> OldSlug["/music/:slug -> Redirect /album/:slug"]
  Root --> NotFound["* (NotFoundPage 404)"]

  classDef ui fill:#151515,stroke:#BFC1C5,color:#F2F0EC;
  classDef redir fill:#1f1a1b,stroke:#9E2028,color:#F2F0EC;

  class Root,Home,Journey,Disco,Album,Track,Collab,Visuals,Legacy,Credits,NotFound ui;
  class OldMusic,OldSlug redir;
```

### Folder Structure

<details>
<summary>Expand annotated repository tree (top 3 levels)</summary>

```text
king-documentary/
├── docs/                  # Blueprint PDF, integration plan, content gaps, launch checklist, QA
│   ├── qa/                # Bundle visualizer output and QA summary
│   └── readme/            # Vector banner asset for README
├── e2e/                   # Playwright E2E and axe-core WCAG 2.2 AA test suite
├── public/                # Static favicon, robots.txt, and sitemap.xml
├── scripts/               # Build-time dataset integrity (verify-data) & launch gate (verify-launch)
└── src/
    ├── app/               # App shell, React Router config, redirects, 404 page
    ├── assets/            # Static SVG placeholders and dev-only extracted PDF references
    ├── components/        # Reusable UI primitives organized by responsibility
    │   ├── layout/        # RootLayout, SiteHeader, SiteFooter, Container
    │   ├── media/         # MediaFrame, EmbedFrame, VinylPlayer, FilmGrain, Vignette
    │   ├── motion/        # PageTransition, TextReveal, ImageReveal, ParallaxImage, ScrollProgress
    │   └── ui/            # Button, SectionHeading, Loader, SkipLink, CustomCursor, ErrorBoundary
    ├── data/              # Canonical source-backed data tables & asset manifest
    ├── features/          # Route-level feature modules (home, timeline, music, visuals, etc.)
    ├── hooks/             # useReducedMotion, usePageMeta, useDebounce
    ├── lib/               # Validators, music search/filter helpers, motion constants, unit tests
    ├── store/             # Zustand global UI store
    ├── styles/            # Design tokens (tokens.css) and Tailwind v4 entry (index.css)
    └── types/             # Strict TypeScript domain interfaces
```

</details>

### Component Hierarchy

`App` wraps the router in Framer Motion's `<MotionConfig reducedMotion="user">`. `RootLayout` renders persistent navigation, accessibility skip links, and `<Outlet />` for lazy feature pages.

```mermaid
flowchart TD
  App["App (MotionConfig)"] --> Router["RouterProvider"]
  Router --> Layout["RootLayout"]
  Layout --> Chrome["SkipLink + ScrollProgress + CustomCursor"]
  Layout --> Header["SiteHeader + Mobile Drawer"]
  Layout --> Main["Outlet (PageTransition)"]
  Layout --> Footer["SiteFooter"]
  Main --> Sections["Feature Sections"]
  Sections --> Primitives["MediaFrame + EmbedFrame + VinylPlayer + Button"]
  Sections --> Motion["TextReveal + ImageReveal + ParallaxImage"]

  classDef ui fill:#151515,stroke:#BFC1C5,color:#F2F0EC;
  class App,Router,Layout,Chrome,Header,Main,Footer,Sections,Primitives,Motion ui;
```

### Data Model

Releases hold canonical metadata once; tracks, collaborations, and chapters reference `releaseId` or `featuredMediaId` by ID. Every entity implements `verificationStatus` and `sourceIds[]`.

```mermaid
erDiagram
  SOURCE {
    string id PK
    string title
    string publisher
    string url
    string accessedAt
  }
  CHAPTER {
    string id PK
    number order
    string slug
    string verificationStatus
    string featuredMediaId FK
  }
  RELEASE {
    string id PK
    string slug
    string releaseType
    string chapterId FK
    string coverMediaId FK
    string verificationStatus
  }
  TRACK {
    string id PK
    string slug
    string releaseId FK
    number trackNumber
    string verificationStatus
  }
  COLLABORATION {
    string id PK
    string releaseId FK
    string trackId FK
    string chapterId FK
    string verificationStatus
  }
  MILESTONE {
    string id PK
    string chapterId FK
    string verificationStatus
  }
  MEDIA_ITEM {
    string id PK
    string rights
    string verificationStatus
  }
  VIDEO_ITEM {
    string id PK
    string category
    string youtubeId
    string thumbnailMediaId FK
    string verificationStatus
  }
  ASSET_MANIFEST {
    string id PK
    string slot
    string rights
  }

  CHAPTER ||--o{ RELEASE : "contains"
  CHAPTER ||--o{ MILESTONE : "documents"
  RELEASE ||--o{ TRACK : "includes"
  RELEASE ||--o{ COLLABORATION : "links"
  MEDIA_ITEM ||--o{ VIDEO_ITEM : "thumbnails"
  ASSET_MANIFEST ||--|| MEDIA_ITEM : "backs"
```

---

## Key Flows

### a) Content Integrity Flow

`verify:data` runs automatically before every production build and fails if any `"verified"` record lacks a valid `sourceId`. Public selectors strip unverified claims so they render as `"In Research"`.

```mermaid
flowchart LR
  Raw["Source Research & Data Tables"] --> Guards["validateDatasetIntegrity()"]
  Guards -->|Missing sourceId| FailBuild["Build Fails (verify:data)"]
  Guards -->|Valid Schema| CheckStatus{"verificationStatus?"}
  CheckStatus -->|verified| PublicUI["Render Public Fact + Source Links"]
  CheckStatus -->|unverified| InResearch["Render 'In Research' State"]
  PublicUI --> LaunchGate["verify:launch Gate"]
  InResearch --> BlockLaunch["Launch Blocked (exit 1)"]

  classDef data fill:#1f1a1b,stroke:#9E2028,color:#F2F0EC;
  classDef ui fill:#151515,stroke:#BFC1C5,color:#F2F0EC;
  class Raw,Guards,FailBuild,CheckStatus,LaunchGate,BlockLaunch data;
  class PublicUI,InResearch ui;
```

### b) Embed Security Flow

`EmbedFrame` never accepts raw URLs from data files. It validates strict Spotify (`22`-char) and YouTube (`11`-char) IDs, checks the host allowlist, and defers YouTube iframe creation until user click.

```mermaid
sequenceDiagram
  participant Data as "Data Layer (ID only)"
  participant Val as "embedValidator.ts"
  participant UI as "EmbedFrame Facade"
  participant User as "Visitor"
  participant Host as "open.spotify.com / youtube-nocookie.com"

  Data->>Val: "Pass resourceType + id"
  Val->>Val: "Regex check + HTTPS allowlist"
  alt Invalid ID or Host
    Val-->>UI: "ok: false (Render safe fallback)"
  else Validated URL
    Val-->>UI: "ok: true (embedUrl + externalUrl)"
    UI-->>User: "Show YouTube thumbnail or lazy Spotify iframe"
    User->>UI: "Click 'Load Video'"
    UI->>Host: "Mount lazy iframe (rel=0, no autoplay)"
  end
```

### c) Unified 3D Hero Stage Lifecycle

The hero stage checks device capability and reduced-motion preferences before dynamically importing `HeroWebGLStage`, binding the live concert `<video>` (`VideoTexture`) or poster fallback for real-time glass refraction, pausing rendering when offscreen or hidden, and disposing Three.js memory on unmount.

```mermaid
flowchart TD
  Hero["HeroSection Mounts"] --> CapCheck{"Reduced motion, low-CPU, or no WebGL?"}
  CapCheck -->|Yes| StaticImg["Render SVG Optical Glass Fallback"]
  CapCheck -->|No| LazyImport["Lazy Import HeroWebGLStage (R3F)"]
  LazyImport -->|Runtime Error| ErrBound["WebGLErrorBoundary -> Fallback"]
  LazyImport -->|Success| Animate["GSAP Entrance + Live VideoTexture Refraction"]
  Animate -->|Offscreen or Tab Hidden| Pause["frameloop='demand' + Video Paused"]
  Animate -->|Unmount| Dispose["Dispose Geometries, Materials & Textures"]

  classDef ui fill:#151515,stroke:#BFC1C5,color:#F2F0EC;
  classDef warn fill:#1f1a1b,stroke:#9E2028,color:#F2F0EC;
  class Hero,CapCheck,StaticImg,LazyImport,Animate,Pause,Dispose ui;
  class ErrBound warn;
```

### d) Animation Ownership

Framer Motion and GSAP never animate the same DOM node. `useReducedMotion` disables both motion systems when the user prefers reduced motion.

```mermaid
flowchart TD
  MotionPref["useReducedMotion()"] -->|true| Static["Instant States / Vertical Timeline"]
  MotionPref -->|false| Split{"Animation Role?"}
  Split -->|Mount, Route, Reveals| FM["Framer Motion (PageTransition, Hero)"]
  Split -->|Scroll Pin & Scrub| GSAP["GSAP + ScrollTrigger (Journey, Parallax)"]

  classDef ui fill:#151515,stroke:#BFC1C5,color:#F2F0EC;
  class MotionPref,Static,Split,FM,GSAP ui;
```

### e) Hero Entrance Sequence

The opening hero orchestrates a timed reveal from an obsidian screen to the `KING` wordmark, subtitle, navigation bar, and scroll indicator.

```mermaid
sequenceDiagram
  participant Screen as "#080808 Canvas"
  participant Portrait as "Hero Portrait"
  participant Title as "KING (Anton)"
  participant Sub as "BEYOND THE CROWN + CTAs"
  participant Nav as "SiteHeader"

  Screen->>Portrait: "0.15s: Masked clip-path reveal"
  Portrait->>Title: "0.42s: Staggered letter reveal (K-I-N-G)"
  Title->>Sub: "0.75s-1.00s: Subtitle, tagline & dual CTAs"
  Sub->>Nav: "0.90s: Header fade-in"
  Nav->>Screen: "1.15s: Scroll indicator appears"
```

### f) Music Archive Flow

Search queries (debounced and NFD-diacritics-normalized) and filters (`year`, `format`) sync bidirectionally with URL search parameters via `useSearchParams`.

```mermaid
flowchart LR
  URL["URL Search Params (?q, ?year, ?format)"] --> Filter["filterReleases() (Albums + Tracks)"]
  Filter --> Grid["AlbumCard Grid"]
  Grid --> Detail["/album/:slug (AlbumDetailPage)"]
  Detail --> Vinyl["VinylPlayer + Tracklist + EmbedFrame"]

  classDef ui fill:#151515,stroke:#BFC1C5,color:#F2F0EC;
  class URL,Filter,Grid,Detail,Vinyl ui;
```

### g) Visitor Journey

```mermaid
flowchart LR
  Home["/ (10-Section Story)"] --> Journey["/journey (Horizontal Chapters)"]
  Journey --> Disco["/discography (Search & Filter)"]
  Disco --> Album["/album/:slug (Vinyl & Spotify)"]
  Album --> Visuals["/visuals (YouTube Facades)"]
  Visuals --> Legacy["/legacy (Closing Chapter)"]

  classDef ui fill:#151515,stroke:#BFC1C5,color:#F2F0EC;
  class Home,Journey,Disco,Album,Visuals,Legacy ui;
```

### h) Build, QA and Deploy Pipeline

Local verification runs through npm scripts; automated CI workflows and Lighthouse CLI runs are marked **Planned**.

```mermaid
flowchart LR
  TS["typecheck"] --> Lint["lint (--max-warnings 0)"]
  Lint --> Unit["test (Vitest)"]
  Unit --> DataCheck["verify:data"]
  DataCheck --> Build["vite build"]
  Build --> E2E["test:e2e (Playwright + axe)"]
  E2E --> LH["Lighthouse CLI (Planned)"]
  LH --> Gate["verify:launch (Gate)"]
  Gate -->|Approved Assets Only| Deploy["Vercel Deploy (Planned)"]

  classDef done fill:#151515,stroke:#BFC1C5,color:#F2F0EC;
  classDef plan fill:#1f1a1b,stroke:#9E2028,color:#F2F0EC;
  class TS,Lint,Unit,DataCheck,Build,E2E,Gate done;
  class LH,Deploy plan;
```

---

## Design System

### Colour Palette (~75% Dark · 15% Silver/Ivory · 10% Crimson)

| Token | Hex | Usage |
| --- | --- | --- |
| Obsidian | `#080808` | Primary canvas background and vignette |
| Charcoal | `#151515` | Elevated card, table, and player surfaces |
| Metallic Silver | `#BFC1C5` | Secondary copy, metadata, borders, and glass highlights |
| Warm Ivory | `#F2F0EC` | Primary display headings, body copy, and focus rings |
| Blood Crimson | `#9E2028` | Selective accents (indicator dots, active borders, scroll progress) |
| Muted Grey | `#777777` | Tokenized neutral border/divider support |

### Typography (Loaded via Google Fonts with `display=swap`)

| Role | Font Family | Usage |
| --- | --- | --- |
| Hero Title | `Anton` | Opening `KING` wordmark (`HeroSection`) |
| Section Headings | `Bebas Neue` | Page and section display titles |
| Body Copy | `Manrope` | Documentary narratives, descriptions, and UI controls |
| Metadata & Dates | `IBM Plex Mono` | Chapter numbers, release dates, filters, and citations |
| Editorial Quotes | `Playfair Display` | Reserved strictly for verified, sourced artist quotes |

---

## Content Integrity and Rights

- **Verification Backbone:** Every entity in `src/data/` carries `verificationStatus` (`"verified"` | `"unverified"`) and `sourceIds[]` pointing to `src/data/sources.ts`. Unverified chapters render `"In Research"` and are stripped from public factual claims.
- **Media & Rights:** Third-party photography extracted from the blueprint PDF is stored locally in `src/assets/placeholders/pdf/` with `rights: "pending-approval"` in [src/data/assets.ts](src/data/assets.ts). Audio and video play strictly via official `EmbedFrame` integrations—no copyrighted media is downloaded or rehosted.
- **Launch Gate:** `npm run verify:launch` fails the build (`exit 1`) while any `pending-approval`, `placeholder`, or `unverified` item exists. See [docs/CONTENT_GAPS.md](docs/CONTENT_GAPS.md) and [docs/LAUNCH_CHECKLIST.md](docs/LAUNCH_CHECKLIST.md).

---

## Performance, Accessibility and SEO

### Techniques Implemented
- Route-level lazy code splitting (`React.lazy`) and manual vendor chunking (`three-vendor`, `gsap-vendor`, `motion-vendor`) in [vite.config.ts](vite.config.ts).
- Lazy 3D canvas loading via `IntersectionObserver`, `frameloop="demand"` when idle/hidden, and `WebGLErrorBoundary`.
- Responsive WebP assets with explicit `width`/`height` and `focalPoint` framing in `MediaFrame`.
- WCAG 2.2 AA compliance: `SkipLink`, semantic landmarks, `:focus-visible` outlines, keyboard-trapped mobile drawer (`ESC` to close), and `prefers-reduced-motion` alternatives everywhere.
- Per-route `<title>`, `<meta>`, Open Graph, Twitter cards, `<link rel="canonical">`, `public/robots.txt`, `public/sitemap.xml`, and verified-only JSON-LD via `usePageMeta`.

### Measured vs Target Results

| Check | Measured in Session | Target |
| --- | --- | --- |
| `npm run verify:data` | Passed (`10` chapters, `8` sources, `12` media items) | `0` failures |
| `npm run typecheck` & `npm run lint` | Passed (`0` errors, `0` warnings) | `0` errors / warnings |
| `npm run test` (`vitest run`) | Passed (`3` files, `13` tests) | All passing |
| `npx playwright test` (`vite preview`) | Passed (`8/8` tests, `0` console errors, `0` axe WCAG 2.2 AA violations across `9` routes) | All passing |
| `vite build` Initial JS (`index` + `motion-vendor` + `HomePage`) | `36.40 kB` + `47.76 kB` + `4.11 kB` gzip (`88.27 kB` gzip; async `three-vendor` `322.67 kB` gzip) | `<= 200 KB` gzip initial |
| Lighthouse Mobile / Desktop | *Not measured in this session (Lighthouse CLI not installed)* | Perf `>= 90`, A11y/SEO `>= 95` |

---

## Getting Started

### Prerequisites
- **Node.js:** v22+ (session verified on Node `v24.19.0` and npm `11.17.0`)

```bash
git clone https://github.com/gary-production-ft/king_supremacy.git
cd king_supremacy
npm install
npm run dev
```

Run verification, unit tests, production build, and E2E checks:

```bash
npm run verify:data
npm run typecheck
npm run lint
npm run test
npm run build
npm run preview
npm run test:e2e
```

---

## Scripts Table

<details>
<summary>Expand all npm scripts from package.json</summary>

| Script | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run verify:data` | Fail if any `verified` entity lacks a valid `sourceId` or media lacks `alt`/`rights` |
| `npm run verify:launch` | Strict launch gate; fails if any `placeholder`, `pending-approval`, or `unverified` item remains |
| `npm run typecheck` | Run strict TypeScript check (`tsc -b --noEmit`) |
| `npm run lint` | Run ESLint across the repo with `--max-warnings 0` |
| `npm run test` | Run Vitest unit tests (`embedValidator`, `validateData`, `musicFilter`) |
| `npm run test:e2e` | Run Playwright E2E + axe-core WCAG 2.2 AA suite against `vite preview` |
| `npm run format` | Format codebase with Prettier |
| `npm run format:check` | Verify Prettier formatting |
| `npm run build` | Run `verify:data`, `tsc -b`, and `vite build` |
| `npm run preview` | Serve the production `dist/` bundle locally |

</details>

---

## Deployment

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fgary-production-ft%2Fking_supremacy)

Deployment configuration is defined in [vercel.json](vercel.json):

- **Framework & Output:** Vite (`npm run build` -> `dist/`).
- **SPA Rewrites:** Routes application paths to `/index.html` while preserving `/assets/*`, `/videos/*`, `favicon.svg`, `robots.txt`, and `sitemap.xml`.
- **Caching:** Immutable `Cache-Control: public, max-age=31536000, immutable` for hashed `/assets/*` bundles and `max-age=86400` for `/videos/*`.
- **Security Headers:** Strict `Content-Security-Policy` (`'self'`, `media-src 'self' blob: data:`, `fonts.googleapis.com`, `fonts.gstatic.com`, `open.spotify.com`, `www.youtube-nocookie.com`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options: DENY`.
- **Environment Variables:** `VITE_SITE_URL` (optional; sets the base origin for canonical URLs and Open Graph tags).

---

## Roadmap and Status

- [x] Phase 1–3 architecture: design tokens, 10-section homepage, lazy R3F crown, horizontal GSAP timeline, discography search/filters, validated embeds, unit & E2E tests, and Vercel config.
- [ ] **Planned:** Replace all `pending-approval` PDF reference images with licensed/approved assets (`docs/CONTENT_GAPS.md`).
- [ ] **Planned:** Verify and populate Chapter 09 (`2025`), `KODAK` (`2024`), YouTube video IDs (`src/data/videos.ts`), and album-level Spotify IDs.
- [ ] **Planned:** Run Lighthouse CLI audits, add GitHub Actions CI workflow, obtain management sign-off, and deploy to Vercel production.

---

### Documentation & Planning Index

| Document | Purpose |
| --- | --- |
| [docs/REDESIGN_PLAN.md](docs/REDESIGN_PLAN.md) | Stage 0 audit & plan for the minimal, image-led redesign |
| [docs/REDESIGN_ASSUMPTIONS.md](docs/REDESIGN_ASSUMPTIONS.md) | Explicit typography, spacing, and motion assumptions |
| [docs/CONTENT_GAPS.md](docs/CONTENT_GAPS.md) | Pending asset approvals and unverified entity ledger |
| [docs/LAUNCH_CHECKLIST.md](docs/LAUNCH_CHECKLIST.md) | Production launch gate criteria (`npm run verify:launch`) |

---

## Credits, Legal and License

- **Concept Project:** This repository is a concept documentary proposal and is not affiliated with or endorsed by KING or his management.
- **Third-Party Trademarks:** Spotify and YouTube names, logos, and embedded players remain the property of their respective owners.
- **Attribution Ledger:** Runtime media credits and primary-source citations are listed on `/credits` ([CreditsPage.tsx](src/features/legal/CreditsPage.tsx)).
- **License:** To be decided (no `LICENSE` file is currently present in the repository).
