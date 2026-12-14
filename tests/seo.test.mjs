import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { once } from 'node:events'
import { fileURLToPath } from 'node:url'
import { readFile } from 'node:fs/promises'
import {
  canonicalRedirect, createSitemap, localizedPagePath, normalizeSiteUrl,
  serializeStructuredData, SEO_PAGES, SITE_LOCALES, SITE_LANGUAGES,
} from '../shared/utils/seo.ts'

const root = fileURLToPath(new URL('../', import.meta.url))
const baseUrl = 'https://silugsystem.com'
const pageCount = Object.keys(SEO_PAGES).length * SITE_LOCALES.length
const servers = []
let production, preview, alternate

async function startServer(overrides = {}) {
  const probe = createServer()
  probe.listen(0, '127.0.0.1')
  await once(probe, 'listening')
  const port = probe.address().port
  await new Promise(resolve => probe.close(resolve))
  const child = spawn(process.execPath, ['.output/server/index.mjs'], {
    cwd: root,
    env: { ...process.env, NITRO_HOST: '127.0.0.1', NITRO_PORT: String(port), NUXT_PUBLIC_I18N_BASE_URL: baseUrl, NUXT_PUBLIC_SITE_INDEXABLE: 'true', ...overrides },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  const server = { child, origin: `http://127.0.0.1:${port}`, output: '' }
  child.stdout.on('data', chunk => { server.output += chunk })
  child.stderr.on('data', chunk => { server.output += chunk })
  servers.push(server)
  for (let i = 0; i < 200; i++) {
    if (child.exitCode !== null) throw new Error(server.output)
    try { if ((await fetch(`${server.origin}/robots.txt`)).ok) return server } catch { /* Startup is asynchronous. */ }
    await new Promise(resolve => setTimeout(resolve, 50))
  }
  throw new Error(`Production server did not start: ${server.output}`)
}

before(async () => {
  production = await startServer()
  preview = await startServer({ NUXT_PUBLIC_SITE_INDEXABLE: 'false' })
  alternate = await startServer({ NUXT_PUBLIC_I18N_BASE_URL: 'https://seo-test.example' })
})
after(async () => {
  await Promise.all(servers.map(async ({ child }) => {
    if (child.exitCode !== null) return
    const stopped = once(child, 'exit')
    child.kill()
    await stopped
  }))
})

const decode = value => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#(?:39|x27);/gi, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b([^>]*)>`, 'gi'))].map(match =>
    Object.fromEntries([...match[1].matchAll(/([\w:-]+)\s*=\s*["']([^"']*)["']/g)].map(([, key, value]) => [key.toLowerCase(), decode(value)])))
}
function meta(html, key) {
  const matches = tags(html, 'meta').filter(tag => tag.name === key || tag.property === key)
  assert.equal(matches.length, 1, `Expected one ${key} meta tag`)
  return matches[0].content
}
function graph(html) {
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(([, attrs]) => attrs.includes('application/ld+json'))
  assert.equal(scripts.length, 1)
  return JSON.parse(scripts[0][2])['@graph']
}

test('canonical aliases normalize known URLs without touching unknown pages', () => {
  assert.equal(canonicalRedirect('/home-1'), '/')
  assert.equal(canonicalRedirect('/r%C3%A9servation/'), '/reservation')
  assert.equal(canonicalRedirect('/en/vid%C3%A9os'), '/en/videos')
  assert.equal(canonicalRedirect('/fr/silug-xp/'), '/silug-xp')
  assert.equal(canonicalRedirect('/en/'), '/en')
  assert.equal(canonicalRedirect('/es/privacy/'), '/es/privacy')
  assert.equal(localizedPagePath('home', 'es'), '/es')
  assert.equal(canonicalRedirect('/unknown/'), undefined)
  assert.equal(canonicalRedirect('/%invalid'), undefined)
  assert.equal(normalizeSiteUrl('https://silugsystem.com/'), baseUrl)
  assert.throws(() => normalizeSiteUrl('javascript:alert(1)'))
  assert.ok(!serializeStructuredData({ text: '</script><script>alert(1)</script>' }).includes('<'))
})

test('all localized pages expose complete, localized, query-free SEO in initial HTML', async () => {
  const titles = new Set(), descriptions = new Set()
  for (const page of Object.keys(SEO_PAGES)) for (const locale of SITE_LOCALES) {
    const path = localizedPagePath(page, locale)
    const response = await fetch(`${production.origin}${path}?utm_source=seo-audit&tracking=1`, { headers: { 'Accept-Language': 'en-US' } })
    assert.equal(response.status, 200, path)
    const html = await response.text()
    const canonical = tags(html, 'link').filter(tag => tag.rel === 'canonical')
    assert.equal(canonical.length, 1)
    assert.equal(canonical[0].href, `${baseUrl}${path}`)
    assert.equal(tags(html, 'html')[0].lang, SITE_LANGUAGES[locale])
    assert.equal((html.match(/<h1(?:\s[^>]*)?>/g) || []).length, 1)
    const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '')
    const messages = JSON.parse(await readFile(new URL(`../i18n/locales/${locale}.json`, import.meta.url), 'utf8'))
    assert.equal(title, messages.seo[`${page}Title`], 'Titles must retain the complete brand text after localization')
    assert.ok(title.length > 20 && title.length < 80)
    titles.add(title)
    const description = meta(html, 'description')
    assert.ok(description.length > 100 && description.length < 200)
    descriptions.add(description)
    assert.equal(meta(html, 'og:title'), title)
    assert.equal(meta(html, 'og:description'), description)
    assert.equal(meta(html, 'og:url'), `${baseUrl}${path}`)
    assert.equal(meta(html, 'og:image'), `${baseUrl}/images/og-silug-${locale}.jpg`)
    assert.equal(meta(html, 'twitter:card'), 'summary_large_image')
    assert.equal(meta(html, 'twitter:description'), description)
    assert.ok(meta(html, 'robots').startsWith('index, follow'))
    const alternates = tags(html, 'link').filter(tag => tag.rel === 'alternate')
    for (const [language, target] of [...SITE_LOCALES.map(code => [SITE_LANGUAGES[code].toLowerCase(), localizedPagePath(page, code)]), ['x-default', localizedPagePath(page, 'fr')]]) {
      assert.equal(alternates.find(link => link.hreflang?.toLowerCase() === language)?.href, `${baseUrl}${target}`)
    }
    assert.ok(alternates.every(link => !link.href.includes('?') && !link.href.includes('#')))
    const languageLinks = tags(html, 'a').filter(tag => tag.hreflang)
    assert.equal(languageLinks.length, SITE_LOCALES.length - 1)
    for (const targetLocale of SITE_LOCALES.filter(code => code !== locale)) {
      assert.ok(languageLinks.some(link => link.hreflang === targetLocale && new URL(link.href, baseUrl).pathname === localizedPagePath(page, targetLocale)), 'Language switch must preserve the page')
    }
    const entities = graph(html)
    assert.ok(entities.some(entity => entity['@type'] === 'Organization'))
    assert.ok(entities.some(entity => entity['@type'] === 'WebSite'))
    assert.ok(entities.some(entity => entity['@type'] === 'WebPage' && entity.url === `${baseUrl}${path}`))
    assert.equal(entities.some(entity => entity['@type'] === 'BreadcrumbList'), page !== 'home')
    if (page === 'home' || page === 'product') {
      const product = entities.find(entity => entity['@type'] === 'Product')
      assert.equal(product.name, 'SILUG XP')
      assert.equal(product.offers, undefined)
      assert.equal(product.aggregateRating, undefined)
    }
    if (page === 'home') {
      assert.match(html, /type="image\/avif"/)
      assert.match(html, /fetchpriority="high"/)
      assert.ok(!html.includes('class="hero-copy" style="opacity:0'))
    }
  }
  assert.equal(titles.size, pageCount)
  assert.equal(descriptions.size, pageCount)
})

test('sitemap and robots advertise only canonical production URLs', async () => {
  const response = await fetch(`${production.origin}/sitemap.xml`)
  assert.match(response.headers.get('content-type'), /application\/xml/)
  const xml = await response.text()
  const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, loc]) => loc)
  assert.equal(locations.length, pageCount)
  assert.equal(new Set(locations).size, pageCount)
  assert.ok(locations.every(url => url.startsWith(baseUrl)))
  assert.equal((xml.match(/hreflang="x-default"/g) || []).length, pageCount)
  assert.ok(xml.includes('<image:loc>'))
  for (const url of locations) assert.equal((await fetch(url.replace(baseUrl, production.origin))).status, 200)
  assert.match(await (await fetch(`${production.origin}/robots.txt`)).text(), /Sitemap: https:\/\/silugsystem\.com\/sitemap\.xml/)
})

test('preview mode cannot advertise indexable pages or a production sitemap', async () => {
  const response = await fetch(`${preview.origin}/en/silug-xp`)
  assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow')
  assert.equal(meta(await response.text(), 'robots'), 'noindex, nofollow')
  assert.ok(!(await (await fetch(`${preview.origin}/sitemap.xml`)).text()).includes('<url>'))
  assert.ok(!(await (await fetch(`${preview.origin}/robots.txt`)).text()).includes('Sitemap:'))
})

test('privacy policies expose localized contact and deletion instructions without JavaScript', async () => {
  for (const locale of SITE_LOCALES) {
    const path = localizedPagePath('privacy', locale)
    const response = await fetch(`${production.origin}${path}`)
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.match(response.headers.get('content-type'), /text\/html/)
    assert.match(html, /id="delete-data"/)
    assert.match(html, /href="#delete-data"/)
    assert.match(html, /href="mailto:info@silugsystem\.com"/)
    const deletionLink = tags(html, 'a').find(tag => tag.href?.startsWith('mailto:info@silugsystem.com?subject='))
    assert.ok(deletionLink, 'Deletion requests must have a usable email link')
    const messages = JSON.parse(await readFile(new URL(`../i18n/locales/${locale}.json`, import.meta.url), 'utf8'))
    assert.equal(decodeURIComponent(deletionLink.href.split('?subject=')[1]), messages.privacy.sections['delete-data'].subject)
    assert.ok(html.includes(messages.privacy.sections['delete-data'].timing))
    for (const section of ['data', 'permissions', 'sharing', 'retention', 'rights', 'website', 'changes', 'contact']) {
      assert.ok(html.includes(`id="${section}"`), `Missing ${section} section`)
    }
    for (const provider of ['MapTiler', 'Expo', 'Sentry', 'Amazon Web Services']) assert.ok(html.includes(provider))
    assert.ok(!graph(html).find(entity => entity['@type'] === 'WebPage').primaryImageOfPage)
    const home = await (await fetch(`${production.origin}${localizedPagePath('home', locale)}`)).text()
    assert.ok(tags(home, 'a').some(tag => tag.href === path), 'Footer must link to the localized privacy policy')
  }
})

test('translation packs have matching keys and preserve interpolation parameters', async () => {
  function flatten(value, prefix = '') {
    return Object.fromEntries(Object.entries(value).flatMap(([key, item]) => {
      const path = prefix ? `${prefix}.${key}` : key
      return typeof item === 'string' ? [[path, item]] : Object.entries(flatten(item, path))
    }))
  }
  const packs = await Promise.all(SITE_LOCALES.map(async locale => flatten(JSON.parse(await readFile(new URL(`../i18n/locales/${locale}.json`, import.meta.url), 'utf8')))))
  const base = packs[0]
  for (const pack of packs) {
    assert.deepEqual(Object.keys(pack).sort(), Object.keys(base).sort())
    for (const key of Object.keys(base)) {
      assert.ok(pack[key].trim(), `Empty translation: ${key}`)
      assert.deepEqual((pack[key].match(/\{[^}]+\}/g) || []).sort(), (base[key].match(/\{[^}]+\}/g) || []).sort(), `Interpolation mismatch: ${key}`)
    }
  }
})

test('runtime canonical origin is shared by HTML, alternates, schema and sitemap', async () => {
  const html = await (await fetch(`${alternate.origin}/en/videos`)).text()
  assert.equal(tags(html, 'link').find(link => link.rel === 'canonical').href, 'https://seo-test.example/en/videos')
  assert.equal(meta(html, 'og:image'), 'https://seo-test.example/images/og-silug-en.jpg')
  assert.ok(graph(html).some(entity => entity.url === 'https://seo-test.example/en/videos'))
  assert.ok((await (await fetch(`${alternate.origin}/sitemap.xml`)).text()).includes('<loc>https://seo-test.example/</loc>'))
})

test('legacy URLs permanently redirect and unknown pages stay real noindex 404s', async () => {
  for (const [from, to] of [['/home-1', '/'], ['/r%C3%A9servation', '/reservation'], ['/vid%C3%A9os', '/videos'], ['/en/silug-xp/', '/en/silug-xp'], ['/fr', '/']]) {
    const response = await fetch(`${production.origin}${from}?utm_source=redirect`, { redirect: 'manual' })
    assert.equal(response.status, 301, from)
    assert.equal(response.headers.get('location'), `${to}?utm_source=redirect`)
  }
  const missing = await fetch(`${production.origin}/not-a-real-page`, { headers: { Accept: 'text/html' } })
  assert.equal(missing.status, 404)
  assert.equal(missing.headers.get('x-robots-tag'), 'noindex, nofollow')
  assert.equal(meta(await missing.text(), 'robots'), 'noindex, nofollow')
  const spanishMissing = await fetch(`${production.origin}/es/not-a-real-page`, { headers: { Accept: 'text/html' } })
  assert.equal(spanishMissing.status, 404)
  const spanishHtml = await spanishMissing.text()
  assert.equal(tags(spanishHtml, 'html')[0].lang, 'es')
  assert.match(spanishHtml, /Página no encontrada/)
  assert.match(spanishHtml, /Volver al inicio/)
})

test('sharing images and responsive media are valid and smaller than the JPEG', async () => {
  for (const locale of SITE_LOCALES) {
    const response = await fetch(`${production.origin}/images/og-silug-${locale}.jpg`)
    assert.equal(response.status, 200)
    assert.match(response.headers.get('content-type'), /image\/jpeg/)
  }
  const original = await readFile(new URL('../public/images/silug-trailer.jpg', import.meta.url))
  const avif = await readFile(new URL('../public/images/silug-trailer-480.avif', import.meta.url))
  assert.ok(avif.length < original.length / 10)
  assert.equal((createSitemap(baseUrl).match(/<url>/g) || []).length, pageCount)
})
