export const SEO_PAGES = {
  home: { path: '/', label: 'nav.home' },
  product: { path: '/silug-xp', label: 'nav.product' },
  reservation: { path: '/reservation', label: 'nav.reservation' },
  videos: { path: '/videos', label: 'nav.videos' },
} as const

export type SeoPage = keyof typeof SEO_PAGES
export type SiteLocale = 'fr' | 'en'
export const SITE_LOCALES = ['fr', 'en'] as const
export const SITE_LANGUAGES = { fr: 'fr-CA', en: 'en-CA' } as const

export function normalizeSiteUrl(value: string) {
  const url = new URL(value)
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('The site URL must use HTTP or HTTPS.')
  return url.origin
}

export function localizedPagePath(page: SeoPage, locale: SiteLocale) {
  const path = SEO_PAGES[page].path
  return locale === 'fr' ? path : `/en${path === '/' ? '' : path}`
}

export function absoluteSiteUrl(baseUrl: string, path = '/') {
  return `${normalizeSiteUrl(baseUrl)}${path.startsWith('/') ? path : `/${path}`}`
}

export function siteIndexingEnabled(value: unknown) {
  return value === true || value === 'true'
}

export function escapeXml(value: string) {
  return value.replace(/[<>&"']/g, char => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[char]!)
}

export function canonicalRedirect(pathname: string): string | undefined {
  let path: string
  try { path = decodeURIComponent(pathname) } catch { return }
  path = path.replace(/\/+$/, '') || '/'
  const aliases: Record<string, string> = {
    '/home-1': '/', '/réservation': '/reservation', '/vidéos': '/videos',
    '/en/home-1': '/en', '/en/réservation': '/en/reservation', '/en/vidéos': '/en/videos',
    '/fr': '/', '/fr/home-1': '/', '/fr/réservation': '/reservation', '/fr/vidéos': '/videos',
    '/fr/reservation': '/reservation', '/fr/silug-xp': '/silug-xp', '/fr/videos': '/videos',
  }
  const target = aliases[path] ?? Object.keys(SEO_PAGES).flatMap(page =>
    SITE_LOCALES.map(locale => localizedPagePath(page as SeoPage, locale))).find(candidate => candidate === path)
  return target && target !== pathname ? target : undefined
}

export function createSitemap(baseUrl: string, indexable = true) {
  const root = normalizeSiteUrl(baseUrl)
  const entries = indexable ? (Object.keys(SEO_PAGES) as SeoPage[]).flatMap(page => {
    const french = absoluteSiteUrl(root, localizedPagePath(page, 'fr'))
    const english = absoluteSiteUrl(root, localizedPagePath(page, 'en'))
    const alternatives = [
      ['fr-CA', french], ['fr', french], ['en-CA', english], ['en', english], ['x-default', french],
    ].map(([language, href]) => `<xhtml:link rel="alternate" hreflang="${language}" href="${escapeXml(href!)}"/>`).join('')
    const image = page !== 'reservation' ? `<image:image><image:loc>${escapeXml(`${root}/images/silug-trailer-1200.webp`)}</image:loc></image:image>` : ''
    return SITE_LOCALES.map(locale => `<url><loc>${escapeXml(absoluteSiteUrl(root, localizedPagePath(page, locale)))}</loc>${alternatives}${image}</url>`)
  }).join('') : ''
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${entries}</urlset>`
}

export function serializeStructuredData(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}
