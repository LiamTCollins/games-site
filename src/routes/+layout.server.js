// Text shown under each game and on the homepage. It is worked out on the server
// so that the archive, guides, and articles are not downloaded with every game.
import { guides } from '$lib/data/guides.js'
import { archiveGames, yesterdayPuzzle } from '$lib/data/archive.js'
import { articleList } from '$lib/data/articles.js'

const reads = articleList.map(({ slug, title, description, game }) => ({ slug, title, description, route: game.route }))

export function load({ route }) {
  const id = route.id?.slice(1)
  if (route.id === '/') return { reads }
  const guide = guides[id]
  if (!guide) return {}
  return {
    extras: {
      guide: { name: guide.name, intro: guide.sections.slice(0, 2) },
      archiveName: archiveGames[id]?.name ?? null,
      yesterday: archiveGames[id] ? yesterdayPuzzle(id) : null,
      related: reads.filter(a => a.route === route.id)
    }
  }
}
