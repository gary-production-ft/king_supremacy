# KING — Artist Documentary

A dark, restrained, editorial film-studio web documentary for **KING**.

## Setup

- **Node.js**: v22+ (verified on v24.19.0)
- **Install dependencies**:

```bash
npm install
```

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run verify:data` | Run dataset integrity check (fails if any `verified` item lacks a valid `sourceId`) |
| `npm run typecheck` | Run strict TypeScript check (`tsc -b --noEmit`) |
| `npm run lint` | Run ESLint with `--max-warnings 0` |
| `npm run test` | Run Vitest unit tests (validators, embed allowlist, search/filter logic) |
| `npm run format` | Format codebase with Prettier |
| `npm run format:check` | Check Prettier formatting |
| `npm run build` | Run `verify:data`, TypeScript build, and Vite production bundle |
| `npm run preview` | Preview production bundle locally |

## Architecture

```text
src/
├── app/              # Router, App shell, NotFoundPage
├── assets/
│   ├── images/       # Approved / licensed WebP & AVIF imagery
│   ├── models/       # Future Three.js / GLTF assets
│   └── placeholders/ # Clearly labelled internal placeholder SVGs
├── components/
│   ├── layout/       # RootLayout, SiteHeader, SiteFooter, Container
│   ├── media/        # MediaFrame, FilmGrain, Vignette
│   ├── motion/       # Framer Motion & GSAP/ScrollTrigger primitives
│   └── ui/           # Button, SectionHeading, Loader, SkipLink
├── data/             # Canonical typed seed tables & verified-only selectors
├── features/
│   ├── home/         # HeroSection, JourneyPreviewSection, CrownStageSlot
│   ├── timeline/     # Journey route
│   ├── music/        # Music route
│   ├── videos/       # Visuals route
│   ├── collaborations/
│   └── legacy/       # Legacy route
├── hooks/            # useReducedMotion
├── lib/              # motion constants, cn helper, runtime type guards
├── store/            # Zustand UI state store
├── styles/           # tokens.css & Tailwind v4 entry
└── types/            # Strict TypeScript domain schemas
```

### Animation Ownership
- **Framer Motion** owns mount, route, and component transitions (`PageTransition`, `TextReveal`, `ImageReveal`, hero sequence).
- **GSAP + ScrollTrigger** owns scroll-pinned and scrubbed sequences (`ParallaxImage`).
- Never animate the same element with both libraries.
- `prefers-reduced-motion` is respected globally via `<MotionConfig reducedMotion="user">`, `useReducedMotion()`, CSS media rules, and GSAP guards.

## Data Integrity Rules

1. Every entity in `src/data/` implements `VerifiableEntity` (`id`, `verificationStatus: "verified" | "unverified"`, `sourceIds: string[]`).
2. `src/data/sources.ts` is the canonical `sources` registry (`id`, `title`, `publisher`, `url`, `accessedAt`).
3. Releases are stored once in `src/data/releases.ts`; tracks and collaborations reference `releaseId` rather than duplicating album metadata.
4. Public selectors (`selectVerified`, `selectChapterOutline`) strip or exclude `unverified` factual content.
5. `npm run verify:data` (executed automatically before `npm run build`) fails the build if:
   - Any `"verified"` item has an empty `sourceIds` array.
   - Any `sourceId` does not exist in `sources`.
   - Any `mediaItems` entry lacks `alt` text or `rights`.
   - Any `track` or `collaboration` references a missing `releaseId`.

## Asset Conventions

- **Locations**: `src/assets/images/` (licensed/approved), `src/assets/placeholders/` (internal placeholders), `src/assets/models/` (3D assets).
- **Naming**: lowercase kebab-case (`king-hero-portrait.avif`, `king-champagne-talk-cover.webp`).
- **Formats**: WebP and AVIF preferred via `MediaFrame` (`<picture>` `<source>` support).
- **Rights & Alt Text**: Every `MediaItem` requires non-empty `alt`, `rights` (`"licensed" | "approved" | "placeholder"`), and `rightsHolder`. Placeholder assets must display a visible placeholder label.

## Dependency Justifications

| Dependency | Justification |
| --- | --- |
| `react`, `react-dom` | Core UI runtime specified by stack |
| `react-router-dom` | Route-level lazy code splitting, layout routes, and navigation |
| `zustand` | Minimal global UI state (header scroll state, mobile drawer, active chapter) |
| `framer-motion` | Mount, route, and component reveal transitions with `reducedMotion` support |
| `gsap` | ScrollTrigger-scrubbed and pinned documentary sequences |
| `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three` | Stack-mandated 3D stage for the upcoming Phase 3 crown slot |
| `lucide-react` | Minimal UI iconography (menu, close, directional arrow) |
| `tailwindcss`, `@tailwindcss/vite` | Utility styling mapped directly to single design-token CSS variables |
| `vitest` (dev) | Zero-runtime unit test runner sharing Vite path aliases for validators and filters |
