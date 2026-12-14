import { absoluteSiteUrl, localizedPagePath, SEO_PAGES, SITE_LANGUAGES, siteIndexingEnabled, serializeStructuredData } from '#shared/utils/seo'
import type { SeoPage, SiteLocale } from '#shared/utils/seo'

export function usePageSeo(page: SeoPage) {
  const { locale, t } = useI18n()
  const config = useRuntimeConfig()
  const lang = computed(() => locale.value as SiteLocale)
  const baseUrl = computed(() => String(config.public.i18n.baseUrl))
  const canonical = computed(() => absoluteSiteUrl(baseUrl.value, localizedPagePath(page, lang.value)))
  const title = computed(() => t(`seo.${page}Title`))
  const description = computed(() => t(`seo.${page}Description`))
  const image = computed(() => absoluteSiteUrl(baseUrl.value, `/images/og-silug-${lang.value}.jpg`))
  const indexable = computed(() => !import.meta.dev && siteIndexingEnabled(config.public.siteIndexable))

  useSeoMeta({
    title, description,
    robots: () => indexable.value ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, nofollow',
    ogType: 'website', ogSiteName: 'Silug System',
    ogTitle: title, ogDescription: description, ogUrl: canonical,
    ogImage: image, ogImageWidth: 1200, ogImageHeight: 630,
    ogImageType: 'image/jpeg', ogImageAlt: () => t('seo.imageAlt'),
    twitterCard: 'summary_large_image', twitterTitle: title, twitterDescription: description,
    twitterImage: image, twitterImageAlt: () => t('seo.imageAlt'),
  })

  useHead(() => {
    const root = absoluteSiteUrl(baseUrl.value, '/')
    const organizationId = `${root}#organization`
    const websiteId = `${root}#website`
    const productId = `${root}#silug-xp`
    const webpageId = `${canonical.value}#webpage`
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization', '@id': organizationId,
        name: 'Silug System', url: root,
        logo: absoluteSiteUrl(baseUrl.value, '/images/silug-logo.png'),
        telephone: '+1-418-573-8872',
        contactPoint: { '@type': 'ContactPoint', telephone: '+1-418-573-8872', contactType: 'customer service', availableLanguage: ['French', 'English'] },
      },
      { '@type': 'WebSite', '@id': websiteId, url: root, name: 'Silug System', publisher: { '@id': organizationId }, inLanguage: Object.values(SITE_LANGUAGES) },
      {
        '@type': 'WebPage', '@id': webpageId, url: canonical.value, name: title.value,
        description: description.value, inLanguage: SITE_LANGUAGES[lang.value],
        isPartOf: { '@id': websiteId }, publisher: { '@id': organizationId },
        ...(page !== 'reservation' && page !== 'privacy' ? { primaryImageOfPage: { '@type': 'ImageObject', url: absoluteSiteUrl(baseUrl.value, '/images/silug-trailer-1200.webp'), width: 1200, height: 1201 } } : {}),
        ...(page === 'product' ? { mainEntity: { '@id': productId } } : {}),
        ...(page !== 'home' ? { breadcrumb: { '@id': `${canonical.value}#breadcrumb` } } : {}),
      },
    ]
    if (page === 'home' || page === 'product') {
      graph.push({
        '@type': 'Product', '@id': productId, name: 'SILUG XP', model: 'SILUG XP',
        url: absoluteSiteUrl(baseUrl.value, localizedPagePath('product', lang.value)),
        description: t('seo.productDescription'), category: t('seo.productCategory'),
        image: absoluteSiteUrl(baseUrl.value, '/images/silug-trailer-1200.webp'),
        brand: { '@type': 'Brand', name: 'Silug System' }, manufacturer: { '@id': organizationId },
      })
    }
    if (page !== 'home') {
      graph.push({
        '@type': 'BreadcrumbList', '@id': `${canonical.value}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('nav.home'), item: absoluteSiteUrl(baseUrl.value, localizedPagePath('home', lang.value)) },
          { '@type': 'ListItem', position: 2, name: t(SEO_PAGES[page].label), item: canonical.value },
        ],
      })
    }
    return {
      script: [{ key: 'silug-structured-data', type: 'application/ld+json', innerHTML: serializeStructuredData({ '@context': 'https://schema.org', '@graph': graph }) }],
    }
  })
}
