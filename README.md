# Silug Landing

> **Do not clone or pull this repository independently. Start with the [Silug workspace](https://github.com/silug-system/silug-workspace) for coordinated checkout, documentation and context.**

A local rebuild of [Silug System](https://silugsystem.com), built with Nuxt 4, Vue 3, Tailwind CSS 4, Lucide icons, Nuxt i18n, TypeScript, and pnpm.

## Run

Use Node.js 22.18 or newer and pnpm 12.

```sh
pnpm install
pnpm dev
```

Open http://127.0.0.1:3100.

On Windows, `start.cmd` also launches the development server and includes the standard local Node/pnpm locations on PATH for that process.

```sh
pnpm typecheck
pnpm build
pnpm preview
```

For a static export, use `pnpm generate`. Output is in `.output/public`.

See [SEO.md](SEO.md) for canonical domain settings, indexing, crawl files and deployment checks. See [CONTRIBUTING.md](CONTRIBUTING.md) for Husky, Conventional Commits and validation commands.

## Pages and language

French is the default, independent of browser language. English routes use `/en` and Spanish routes use `/es`. The language links preserve the current page and section. Complete translation dictionaries are in `i18n/locales`. Light/dark preferences are saved locally and restored before the page renders.

## Visual motion

The capability strip uses the page's neutral background in both themes. Theme changes use a circular View Transition from the switch, with CSS color transitions as a browser fallback. Motion's small JavaScript animation runtime powers icon and scroll-entry animations; cards also have subtle hover feedback.

The four hero sections use the supplied Vue Bits Topography renderer with explicit performance limits. Desktop rendering is capped at 24 FPS with an 8,000-cell terrain target and a maximum 960 × 540 canvas. Mobile rendering is capped at 15 FPS with a 4,000-cell target and a maximum 480 × 400 canvas. Actual canvas dimensions can be smaller depending on viewport size. Bloom, depth-of-field, mouse picking/sculpting and parallax are disabled. A timer schedules only the permitted animation frames rather than rendering at the display refresh rate.

The renderer is loaded on first visibility after page load and an idle opportunity and pauses while scrolling, offscreen, during theme transitions and when the tab is hidden. Pausing cancels queued frames and timers. Unmounting disposes observers, listeners and GPU resources. A precomputed contour SVG is shown while the renderer loads, when WebGL is unavailable, for reduced-motion preferences, or without JavaScript. The terrain follows the light/dark palette.

The top announcement bar presents the SILUG XP prelaunch offer and its end date, with a localized link to the reservation page's offer details.

The offer panel has a restrained accent border, discount label and larger body text. Following the banner link adds a soft outline around this panel. Both languages present the discount, unit price, quantity, region and end date directly in Silug's voice.

The page scrollbar overlays the content with a transparent background, so banners and section backgrounds extend to the right edge without a reserved gutter. Its thumb appears during scrolling, with scroll keys or when the pointer approaches the edge, then fades after 900 ms of inactivity. Dragging and keyboard controls remain available. Nested scroll areas keep thin native scrollbars. Without JavaScript or with forced-color preferences, the page retains its native scrollbar.

| Page | French | English | Spanish |
| --- | --- | --- | --- |
| Home | `/` | `/en` | `/es` |
| SILUG XP | `/silug-xp` | `/en/silug-xp` | `/es/silug-xp` |
| Reservation | `/reservation` | `/en/reservation` | `/es/reservation` |
| Videos | `/videos` | `/en/videos` | `/es/videos` |
| Privacy policy | `/privacy` | `/en/privacy` | `/es/privacy` |

The original `/home-1`, `/réservation`, and `/vidéos` paths redirect to their new equivalents when served by Nuxt. A static host should configure those redirects separately.

## Privacy policy and Google Play

The privacy page covers the current mobile app, SILUG XP modules and this website in French, English and Spanish. It is linked in the footer and rendered in the initial HTML, including the contact details and a prominent email deletion request at `#delete-data`. Privacy requests go to `info@silugsystem.com`; verified deletion requests are completed within 14 days, as confirmed by the owner.

After deploying this build to the public domain, use `https://silugsystem.com/privacy` (French) or `https://silugsystem.com/en/privacy` (English), or `https://silugsystem.com/es/privacy` (Spanish) in the Google Play privacy policy field. The corresponding `#delete-data` URL provides the external deletion instructions. Verify the public URL before submitting it; local changes do not publish the page.

See [PRIVACY.md](PRIVACY.md) for the source audit, operational commitments and remaining Play Console/app integration steps.

## Reservation handling

The reservation page validates the six contact/order fields, optional additional comments and newsletter preference, prepares a reviewable summary, and lets visitors copy it. The final link opens the existing official Silug reservation form. No request is sent from this project, no payment is collected, and the summary is not a confirmed reservation. Information entered in the preparation form is held only in page memory. Connecting direct submission requires an authorized form/email backend; no undocumented GoDaddy endpoint is reused.

## Content and source notes

Research performed December 3, 2026. See [RESEARCH.md](RESEARCH.md) for the source inventory and content decisions. The original logo, trailer photo and YouTube video are retained. The app-style illustration is clearly labelled and is not a screenshot of a production application.

The prelaunch offer lists 30% off at CAD 1,049.99 per unit for 100 units in the Québec region, with an end date of September 25, 2026. Regular pricing and SIM/LTE service terms are also retained.

No analytics scripts or nonessential cookies are installed. YouTube is loaded only after the visitor presses play; it uses the privacy-enhanced embed domain. Local storage is used only for theme preference.

This is a standalone local project. It does not modify the existing website or other Silug projects.

[Documentation index](../docs/README.md)
