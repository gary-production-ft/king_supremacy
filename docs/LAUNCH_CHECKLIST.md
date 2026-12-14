# KING Documentary — Publication Launch Checklist

**Status: BLOCKED ON HUMAN AUTHORIZATION, RIGHTS & PRIMARY-SOURCE DATA**

Do **not** publish to a production domain until every item below is checked off and `npm run verify:launch` exits with code `0`.

---

## 1. Artist & Management Authorization
- [ ] Written authorization from KING / official management to publish the documentary site.
- [ ] Production domain approved and DNS configured.
- [ ] Official social channel URLs (`Instagram`, `YouTube`, `Spotify`) verified and updated in `src/components/layout/SiteHeader.tsx`.

## 2. Image, Video & 3D Asset Rights
- [ ] Replace `media-hero-portrait-placeholder` (`src/assets/placeholders/king-hero-portrait.svg`) with licensed/approved high-resolution WebP/AVIF portrait.
- [ ] Replace `media-crown-slot-placeholder` (`src/assets/placeholders/king-crown-slot.svg`) and procedural 3D crown stand-in (`src/features/home/Crown3DScene.tsx`) with approved GLB model (or sign off on procedural stand-in).
- [ ] Verify every `MediaItem` in `src/data/mediaItems.ts` has `rights: "licensed"` or `"approved"` and accurate `rightsHolder` attribution.
- [ ] Confirm no `"placeholder"` entries remain (`npm run verify:launch` enforces this).

## 3. Biography, Discography & Primary-Source Verification
- [ ] Populate `src/data/sources.ts` with primary-source citations (`title`, `publisher`, `url`, `accessedAt`).
- [ ] Verify and source all 10 chapters in `src/data/chapters.ts` (`verificationStatus: "verified"`).
- [ ] Populate canonical `src/data/releases.ts` and `src/data/tracks.ts` with verified release dates, Spotify IDs, and tracklists.
- [ ] Populate `src/data/videos.ts` with verified YouTube IDs and official source URLs.
- [ ] Populate `src/data/collaborations.ts` and `src/data/milestones.ts` with verified records.
- [ ] Confirm `npm run verify:launch` passes with zero `"unverified"` entities.

## 4. Credits, Legal & Official Branding
- [ ] Review `/credits` (`src/features/legal/CreditsPage.tsx`) for complete photographer, label, and platform attributions.
- [ ] Confirm `VITE_SITE_URL` environment variable is set in Vercel for canonical URLs and Open Graph tags.
- [ ] Confirm `public/robots.txt` and `public/sitemap.xml` match the production domain.

## 5. Pre-Launch Technical Gate
- [ ] `npm run verify:data` passes.
- [ ] `npm run verify:launch` passes (zero placeholders, zero unverified items).
- [ ] `npm run typecheck`, `npm run lint`, `npm run test`, and `npm run build` pass.
- [ ] Playwright E2E + axe-core + Lighthouse mobile (`>= 90` Performance, `>= 95` Accessibility/SEO/Best Practices) pass.
