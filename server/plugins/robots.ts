import { siteIndexingEnabled } from '#shared/utils/seo'

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('beforeResponse', (event) => {
    const config = useRuntimeConfig(event)
    if (import.meta.dev || !siteIndexingEnabled(config.public.siteIndexable) || getResponseStatus(event) >= 400) {
      setResponseHeader(event, 'X-Robots-Tag', 'noindex, nofollow')
    }
  })
})
