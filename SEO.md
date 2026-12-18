# Search visibility

The canonical production origin is `https://silugsystem.com`. French pages use the root routes; English equivalents use `/en` and Spanish equivalents use `/es`. Metadata, language alternates, structured data and the sitemap share the same origin.

## Implemented

- Unique French, English and Spanish titles and descriptions, rendered in the initial HTML on all fifteen pages.
- Query-free canonical URLs, reciprocal language alternates and French `x-default` links.
- Localized Open Graph and Twitter previews with 1200 × 630 sharing images.
- Organization, WebSite, WebPage, Product and breadcrumb JSON-LD using the existing site content. Product data does not claim ratings, stock or a current promotional offer.
- An fifteen-page `/sitemap.xml`, including language alternates and images, advertised by `/robots.txt`.
- Permanent redirects for legacy accented paths, `/home-1`, French-prefix duplicates and trailing slashes on known pages. Unknown pages retain a real 404 response with `noindex`.
- Development and preview pages carry `noindex`; preview sitemaps contain no page entries. Crawling remains allowed so crawlers can read the indexing directives.
- Responsive AVIF/WebP images with explicit dimensions and priority on the main image. The 480-pixel AVIF is about 12 KB, compared with the 488 KB source JPEG.
- Hero text is visible before hydration. Topography initialization waits for page load and an idle opportunity; its existing rendering limits and pause behavior remain enabled.

## Deployment

See `.env.example` for these settings:

| Setting | Purpose |
| --- | --- |
| `NUXT_PUBLIC_I18N_BASE_URL` | Canonical origin; defaults to `https://silugsystem.com`. |
| `NUXT_PUBLIC_SITE_INDEXABLE` | `true` for production, `false` for staging or previews. Vercel preview builds default to `false` when this override is absent. |
| `NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional verification token from the site's Google Search Console account. |
| `NUXT_PUBLIC_BING_SITE_VERIFICATION` | Optional verification token from Bing Webmaster Tools. |

Nuxt server deployments read these values at runtime. Static exports bake them into the generated files, so set them before `pnpm generate`.

Connect `silugsystem.com` to the intended production deployment. Canonical metadata alone does not change DNS or replace the currently hosted site. Configure a permanent redirect from secondary hosts, including `www` or an old deployment hostname, to the chosen canonical origin using the hosting provider's domain settings.

After the domain serves this build, verify ownership in Google Search Console and Bing Webmaster Tools and submit `https://silugsystem.com/sitemap.xml`. Confirm that production is indexable and inspect a URL in each language. Search engines control crawling, indexing and rankings; no live ranking or field Core Web Vitals result is claimed here.

Static hosting must separately configure the legacy redirects and preserve HTTP 404 status for unknown routes. Nuxt middleware cannot run on a plain file host.

The reservation preparation form still hands final submission to the existing form at `/réservation`. Before moving the domain away from its existing host, connect a supported reservation backend or preserve that form at a distinct destination; the new canonical redirect otherwise resolves that legacy path back to this project's reservation page.

## Checks

```sh
pnpm typecheck
pnpm build
pnpm test:seo
pnpm generate
```

The SEO tests inspect production HTML and crawl endpoints across all fifteen routes, preview indexing, runtime domain overrides, permanent redirects and 404 responses. Generate media again after changing the original trailer photo or sharing artwork with `pnpm assets:generate`.

Commit-message conventions and the Husky workflow are documented in [CONTRIBUTING.md](CONTRIBUTING.md).

## References

- [Google: canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google: localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Google: structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Google: image SEO](https://developers.google.com/search/docs/appearance/google-images)
- [Nuxt i18n: SEO](https://i18n.nuxtjs.org/docs/guide/seo)

[Documentation index](../docs/README.md)
