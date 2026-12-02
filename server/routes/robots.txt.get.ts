import { absoluteSiteUrl, siteIndexingEnabled } from '#shared/utils/seo'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const indexable = !import.meta.dev && siteIndexingEnabled(config.public.siteIndexable)
  setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  setResponseHeader(event, 'Cache-Control', indexable ? 'public, max-age=3600, s-maxage=3600' : 'no-store')
  // Crawlers must be able to read the noindex meta/header on preview pages.
  return `User-agent: *\nAllow: /\n${indexable ? `\nSitemap: ${absoluteSiteUrl(String(config.public.i18n.baseUrl), '/sitemap.xml')}\n` : ''}`
})
