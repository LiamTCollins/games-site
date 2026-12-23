// Text shown under each game and on the homepage. It is worked out on the server
// so that the archive, guides, and articles are not downloaded with every game.
import { guides } from '$lib/data/guides.js'
import { archiveGames, yesterdayPuzzle } from '$lib/data/archive.js'
import { physicsNotes } from '$lib/data/physics-notes.js'
import { getDailyNumber } from '$lib/utils/daily.js'
import { articleList } from '$lib/data/articles.js'

const reads = articleList.map(({ slug, title, description, game }) => ({ slug, title, description, route: game.route }))

export function load({ route, url }) {
  const id = route.id?.slice(1)
  if (route.id === '/') return { reads }
  const guide = guides[id]
  if (!guide) return {}
  const game = archiveGames[id]
  const today = getDailyNumber()
  const asked = game ? Number(url.searchParams.get('puzzle')) : 0
  const past = Number.isInteger(asked) && asked >= 1 && asked < today ? asked : null
  return {
    extras: {
      // Shown when a Physicsle game ends.
      explain: id === 'physicsle' ? physicsNotes[game.entry((past ?? today) - 1).title] : null,
      guide: { name: guide.name, intro: guide.sections.slice(0, 2) },
      archiveName: game?.name ?? null,
      // Hidden while someone is playing yesterday's puzzle, so it is not spoiled.
      yesterday: game && past !== today - 1 ? yesterdayPuzzle(id) : null,
      related: reads.filter(a => a.route === route.id)
    }
  }
}
