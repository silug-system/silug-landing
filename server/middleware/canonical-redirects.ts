import { canonicalRedirect } from '#shared/utils/seo'

export default defineEventHandler((event) => {
  const url = getRequestURL(event)
  const target = canonicalRedirect(url.pathname)
  if (target) return sendRedirect(event, `${target}${url.search}`, 301)
})
