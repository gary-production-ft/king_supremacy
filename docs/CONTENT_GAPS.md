# KING — BEYOND THE CROWN: Content Gaps Report

This document lists every missing fact, link, embed ID, image, and primary source grouped by page/route so you know exactly what to supply next.

---

## Global / Navigation / Brand
- **Artist Management Approval:** Written confirmation required before removing the "Concept Project" notice on `/credits` or branding as an official platform.
- **Verified Quotes:** No verified, sourced artist quotes have been supplied yet (`Playfair Display` quote styling is ready when quotes + `sourceIds` are added).
- **Production Domain (`VITE_SITE_URL`):** Final domain needed for `canonical` URLs, Open Graph, and `public/sitemap.xml`.

## Homepage (`/`)
- **Hero Portrait (`slot: hero`):** Currently uses dev-only PDF reference placeholder (`rights: "pending-approval"`). Needs approved high-resolution WebP/AVIF wide centred portrait.
- **Section 2 — The Beginning (`slot: intro`):** Needs approved editorial close portrait (medium crop).
- **Section 3 — The Independent Beginning (`slot: independent`):** Needs approved monochrome live/candid photography + verified 2012–2018 independent release list.
- **Section 4 — MTV Hustle (`slot: mtv-hustle`):** Needs approved stage/performance photography (no MTV logos), archival YouTube performance IDs, and interview links.
- **Section 10 — Legacy & Closing (`slot: closing`):** Needs approved bold single-colour-backdrop portrait.
- **3D Crown (`slot: crown-3d`):** Currently uses procedural architectural silver crown stand-in. Supply optimized `.glb` (`public/models/crown.glb`) if a custom sculpt is desired.

## The Journey (`/journey`)
- **Chapter 09 (`The Next Chapter`, 2025):** Currently `"unverified"` ("In Research"). Needs verified 2025–2026 milestones and sources.
- **Chapter 08 (`Expanding the Sound`, 2024):** Blueprint mentions `KODAK` alongside `MONOPOLY MOVES`; needs verified release date and primary source for `KODAK`.
- **Suggested Sources (Blueprint Section 10):** Cross-check and add direct article URLs from `NME`, `Hindustan Times`, `The Hollywood Reporter India`, `Entrepreneur India`, and `MusicBrainz` IDs.

## Discography (`/discography`, `/album/:slug`, `/track/:slug`)
- **Official Album Artwork (`coverMediaId`):** All 8 releases currently fall back to dev-only placeholders. Supply official high-res album/EP covers (`1:1`) for:
  - *Talismann* (2018)
  - *Mashhoor Chapter 1* (2019)
  - *The Carnival* (2020)
  - *The Gorilla Bounce* (2021)
  - *Champagne Talk* (2022)
  - *Maan Meri Jaan (Afterlife)* (2023)
  - *New Life* (2023)
  - *Monopoly Moves* (2024)
- **Album-Level Spotify IDs (`spotifyId`):** Currently only the Artist ID (`5NHm4TU5Twz7owibYxJfFU`) is verified. Supply individual 22-character Spotify album/single IDs for each release.
- **Complete Tracklists & Credits:** Only 6 verified tracks are seeded; full tracklists, durations, producers, and songwriters are needed for each release.

## Visual Archive (`/visuals`)
- **YouTube Video IDs (`src/data/videos.ts`):** Currently empty (`0` items). Supply verified 11-character YouTube IDs + official source URLs across:
  - Music Videos
  - Live Performances
  - Interviews
  - Behind the Scenes
  - Documentary

## Collaborations (`/collaborations`)
- **Additional Collaborations:** Currently 2 verified entries (*Nick Jonas — Maan Meri Jaan (Afterlife)*, *Drishyam 2 — Sahi Galat*). Supply verified credits, dates, and official listening links for additional collaborations (e.g., Gucci Mane, Julia Michaels, etc. with primary sources).
