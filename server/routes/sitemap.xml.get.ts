import { createSitemap, siteIndexingEnabled } from '#shared/utils/seo'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const indexable = !import.meta.dev && siteIndexingEnabled(config.public.siteIndexable)
  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  setResponseHeader(event, 'Cache-Control', indexable ? 'public, max-age=3600, s-maxage=3600' : 'no-store')
  return createSitemap(String(config.public.i18n.baseUrl), indexable)
})
