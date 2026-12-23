// Text shown under each game and on the homepage. It is worked out on the server
// so that the archive, guides, and articles are not downloaded with every game.
import { guides } from '$lib/data/guides.js'
import { archiveGames, yesterdayPuzzle } from '$lib/data/archive.js'
import { getDailyNumber } from '$lib/utils/daily.js'
import { REFERENCES } from '$lib/data/references.js'
import { articleList } from '$lib/data/articles.js'

const reads = articleList.map(({ slug, title, description, game }) => ({ slug, title, description, route: game.route }))

// Long reference pages, by the game they belong to.
const references = Object.entries(REFERENCES).map(([id, r]) => ({ id, ...r }))

export function load({ route, url }) {
  const id = route.id?.slice(1)
  if (route.id === '/') return { reads, references }
  const guide = guides[id]
  if (!guide) return {}
  const game = archiveGames[id]
  const today = getDailyNumber()
  const asked = game ? Number(url.searchParams.get('puzzle')) : 0
  const past = Number.isInteger(asked) && asked >= 1 && asked < today ? asked : null
  return {
    extras: {
      // Shown when the game ends.
      explain: game?.entry((past ?? today) - 1).explain ?? null,
      guide: { name: guide.name, intro: guide.sections.slice(0, 2) },
      archiveName: game?.name ?? null,
      // Hidden while someone is playing yesterday's puzzle, so it is not spoiled.
      yesterday: game && past !== today - 1 ? yesterdayPuzzle(id) : null,
      reference: REFERENCES[id] ?? null,
      related: reads.filter(a => a.route === route.id)
    }
  }
}
