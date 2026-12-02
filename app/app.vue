<script setup lang="ts">
const { t } = useI18n()
const config = useRuntimeConfig()
if (import.meta.prerender) prerenderRoutes(['/robots.txt', '/sitemap.xml'])
const localeHead = useLocaleHead({ seo: { canonicalQueries: [] } })
useHead(() => ({
  htmlAttrs: localeHead.value.htmlAttrs,
  link: localeHead.value.link?.map(link => ({ ...link, href: link.href ? new URL(link.href).href : undefined })),
  // Page metadata owns og:url; the locale helper owns language alternates.
  meta: localeHead.value.meta?.filter(meta => meta.property !== 'og:url'),
}))
useHead(() => ({
  meta: [
    ...(config.public.googleSiteVerification ? [{ name: 'google-site-verification', content: String(config.public.googleSiteVerification) }] : []),
    ...(config.public.bingSiteVerification ? [{ name: 'msvalidate.01', content: String(config.public.bingSiteVerification) }] : []),
  ],
}))
</script>

<template>
  <a class="skip-link" href="#main">{{ t('nav.skip') }}</a>
  <SiteHeader />
  <main id="main"><NuxtPage /></main>
  <SiteFooter />
  <PageScrollbar />
</template>
