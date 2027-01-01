import { guides } from '$lib/data/guides.js'
import { archiveGames, yesterdayPuzzle } from '$lib/data/archive.js'
import { articles } from '$lib/data/articles.js'
import { topics } from '$lib/data/physics-topics.js'

const SITE = 'https://daily-le.com'

const gameRoutes = [
  '/more-or-less',
  '/reaction', '/blindtap', '/whodunit', '/sportle', '/physicsle',
  '/datele', '/languagle', '/statele', '/elemently', '/capitdle', '/distantle'
]

const staticRoutes = ['/', '/about', '/privacy', '/terms', '/contact', '/faq', '/groups', '/how-to-play', '/archive', '/articles', '/physics', '/physicsle/practice', '/sports', '/languages']

export function GET() {
  const guideRoutes = Object.keys(guides).map(slug => `/how-to-play/${slug}`)
  const archiveRoutes = Object.keys(archiveGames).filter(id => yesterdayPuzzle(id)).map(slug => `/archive/${slug}`)
  const articleRoutes = Object.keys(articles).map(slug => `/articles/${slug}`)
  const urls = [...staticRoutes, ...gameRoutes, ...guideRoutes, ...archiveRoutes, ...articleRoutes, ...topics.map(t => `/physics/${t.id}`)]

  // Games and the archive change every day (yesterday's answer moves in). Articles have a
  // date. Everything else has no lastmod: search engines stop trusting dates that are guesses.
  const today = new Date().toISOString().slice(0, 10)
  const changed = u => {
    if (u === '/' || gameRoutes.includes(u) || u.startsWith('/archive')) return today
    return articles[u.split('/articles/')[1]]?.published
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc>${changed(u) ? `<lastmod>${changed(u)}</lastmod>` : ''}</url>`).join('\n')}
</urlset>`

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600' }
  })
}
