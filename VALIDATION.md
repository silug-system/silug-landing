# Validation

## Spanish language support — December 15, 2026

- Added the complete Spanish dictionary, including privacy/deletion content and the confirmed 14-day commitment. French remains the default; Spanish routes use `/es`.
- `pnpm typecheck`, `pnpm build`, all nine production SEO/i18n tests and all four commit-message tests passed.
- Production checks cover all fifteen localized pages, matching translation keys/interpolation, language links preserving the page, reciprocal Spanish alternates, sitemap entries, sharing images and the Spanish 404 page.
- Regenerated assets and reviewed the Spanish sharing image. Existing French/English images and responsive photos remained unchanged.
- Browser review confirmed Spanish privacy content, the deletion email action and switching Spanish → English → Spanish while preserving `#delete-data`. No browser warnings or errors were captured.
- Refreshed the workspace code graph with `./ops/graphify.ps1 index`.

## Privacy policy — December 15, 2026

- `pnpm typecheck` and `pnpm build`: passed. The build reports the existing upstream CSS sourcemap deprecation warning.
- All eight production SEO tests passed, covering ten localized pages, canonical/alternate URLs, sitemap/robots, previews, redirects, 404s and media. The new privacy test verifies full server-rendered sections, usable localized deletion email subjects, the 14-day commitment and footer links in both languages.
- All four commit-message tests passed.
- Desktop browser review confirmed the English layout, prominent deletion panel, anchor navigation and French language switch preserving `#delete-data`. No browser errors or warnings were captured during the review.
- Workspace Graphify index refreshed with `./ops/graphify.ps1 index` (local code-only extraction; no semantic extraction or live database access).
- Deployment, live-domain verification, the mobile app policy link and Play Console Data safety submission remain separate steps; see [PRIVACY.md](PRIVACY.md).

## Scrollbar gutter correction

- Typecheck, production build and all seven production SEO regression tests passed.
- Replaced the reserved page scrollbar gutter with a transparent overlay thumb. The native document remains the scroll container.
- Browser checks in light and dark modes confirmed that the page width and announcement's right edge equal the 1280-pixel viewport width, with no horizontal overflow.
- Confirmed thumb dragging moves the page, the Home key returns to the top, and the thumb fades to zero opacity after inactivity.
- No browser warnings or errors were observed during these checks. The overlay updates only during scrolling or resizing and restores native scrollbars for forced-color preferences or without JavaScript.

## SEO, comments, scrollbars and commit workflow

Validated December 3, 2026:

- Typecheck and production build passed.
- Seven production SEO tests passed across all eight localized pages, sitemap/robots, preview indexing, runtime canonical origin overrides, redirects, real noindex 404 responses and responsive media.
- Static export passed. Verified eight canonical pages with indexable localized metadata and JSON-LD, an eight-entry sitemap, robots.txt and a rendered noindex 404 page.
- Browser review confirmed the full translated title, canonical `https://silugsystem.com/en/reservation`, and no observed production browser errors.
- Optional additional comments appear in both languages, are included with line breaks in the request summary and remain when returning to edit. No external form was submitted.
- Browser review confirmed the scrollbar becomes active on movement, loses its active class when idle and returns to fully transparent colors. Repeated one-pixel rounding changes no longer keep it visible.
- Four Commitlint tests passed. A direct test of the installed Git commit-message hook rejected an unstructured message and accepted a Conventional Commit.
- Responsive photo assets and French/English 1200 × 630 social preview images were generated from the retained source assets. The 480-pixel AVIF is approximately 12 KB versus the 488 KB source JPEG.

No Lighthouse score, production indexing, ranking improvement or field Core Web Vitals result was measured. Domain connection and Search Console ownership remain deployment/account tasks; see SEO.md.

Validated locally on December 3, 2026.

- `pnpm typecheck`: passed.
- `pnpm build`: passed; Nuxt 4.7.1, Vue 3.5.46, Nitro 2.14.0.
- Development server: all eight French/English routes return HTTP 200 with rendered headings.
- French/English translation dictionaries: matching keys.
- Production server: all eight routes return HTTP 200 with the correct HTML language; the legacy home redirect and optimized photo also return successfully.
- Browser desktop review: original assets display, orange/navy design is legible in light and dark modes, English navigation and headings render correctly.
- Theme remains dark after page reload; language switch changes route and HTML language.
- Mobile review at 390 × 844: no horizontal overflow observed, layout stacks correctly, menu opens and navigation closes it.
- Reservation validation: empty required fields prevent review. Valid sample data produces a summary and official-form link. Returning to edit retains the entered data. No external reservation was submitted.
- Video activation: play control replaces the poster with the correct privacy-enhanced YouTube iframe. Third-party playback availability remains controlled by YouTube.

Build output includes upstream warnings about a deprecated CSS sourcemap option and plugin timings. They do not prevent typechecking or production compilation.

The form deliberately hands final submission to the original official site. Direct reservation submission needs a connected, authorized backend.

## Hero, background and motion update

- Updated `pnpm typecheck` and `pnpm build`: passed. All eight localized routes return HTTP 200 from the rebuilt production server and include the hero backdrop wrapper.
- Capability backgrounds match the page in each theme, with no separate blue band. The later light-mode adjustment changes the shared light background to gray (`#e9edf0`).
- Supplied Vue Bits Topography renders in WebGL with no observed browser errors. Checked one active canvas within the hero only, including after route/language changes.
- Theme switch changes the page, synchronizes Topography's light/dark rendering, updates its accessible pressed state, and completes the reveal without leaving the page locked. Saved dark mode survives reload.
- Motion entrance effects are applied to hero content, capability items, feature cards, the application illustration and closing CTA. Hover feedback is restricted to precise pointing devices.
- Mobile layout checked at 390 × 844: no horizontal overflow, hero canvas contained, mobile navigation and language switching functional.
- Reservation behavior rechecked with synthetic local data: required fields block empty submission; valid fields produce a review summary and official form link. No external form was submitted.
- Reduced-motion behavior implemented in the theme composable, reveal directive and hero wrapper; operating-system preferences were not changed during validation.

## Light-mode contrast adjustment

- Light surfaces, borders and muted text use a darker gray palette; body background verified as `rgb(233, 237, 240)` in the browser.
- Light-mode Topography uses darker orange ink, increased opacity and line width, reduced fog/blur and no glow. Visually verified that contours are visible and remain inside the hero.
- Theme transition finishes successfully; no observed browser console errors. The user's existing development server was reused and left running.

## Announcement banner and rendering performance

- Added a French/English 30% prelaunch banner above navigation. It explicitly retains the published September 25, 2026 end date and links to the matching offer section.
- Replaced the active WebGL terrain renderer with a 38 KB precomputed SVG (14 KB gzip), derived from the supplied Vue Bits terrain functions. Browser checks confirm zero canvas elements. Original source remains available for reference but is not rendered.
- Desktop CSS motion pauses during scroll, offscreen, while the tab is hidden and during theme changes. Verified an offscreen hero reports `data-animate="false"` and `animation-play-state: paused`.
- At 390 × 844, verified static contours, zero canvas elements, a fitting banner and no horizontal overflow. Banner navigation reaches the correct localized reservation section.
- Removed the sticky header's backdrop blur to reduce scroll compositing cost.
- Fixed a URL-fragment hydration mismatch in the language switch. A direct reload of the offer anchor now has no observed warnings/errors; language switching preserves the anchor and positions the offer below the sticky header.
- `pnpm typecheck`: passed. These checks establish the removal of the continuous WebGL workload; no device-wide FPS benchmark is claimed.

## Restored Vue Bits animation and offer emphasis (current)

This replaces the SVG-only rendering described in the preceding update.

- Restored the actual Vue Bits terrain and morph animation with bounded resolution, geometry and frame scheduling. Bloom, depth-of-field and pointer-driven sculpting are disabled.
- Desktop browser check: one hero canvas at 949 × 500, configured 24 FPS cap and 8,000-cell terrain target; successive screenshots show changing terrain.
- Mobile check at 390 × 844: one hero canvas at 167 × 400, configured 15 FPS cap and 4,000-cell target, with no horizontal overflow.
- Offscreen check: the renderer reports paused. Its pause handler cancels the pending timer and animation frame; hidden-tab and theme-transition paths use the same pause mechanism.
- Offer emphasis checked in French and English at desktop/mobile sizes. Border, discount label, larger text and anchor outline provide restrained focus; the historical offer text remains intact.
- No observed browser console warnings/errors during these checks. `pnpm typecheck`: passed. Frame limits are configured caps, not a claim of measured device FPS.

## Silug offer wording

- French and English offer headings, descriptions and banner dates now state the promotion directly in Silug's voice: discount, unit price, 100-unit limit, Québec region and end date.
- Removed visitor-facing references to an original website, advertised dates, a published process and explanatory availability commentary.

[Documentation index](../docs/README.md)
