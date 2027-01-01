import { error } from '@sveltejs/kit'
import { archiveGames, recentPuzzles } from '$lib/data/archive.js'
import { guides } from '$lib/data/guides.js'

// Rendered per request so the archive moves forward every day.
export const prerender = false

export function load({ params }) {
  const game = archiveGames[params.game]
  const puzzles = recentPuzzles(params.game)
  if (!game || !puzzles.length) throw error(404, 'Archive not found')
  return {
    id: params.game,
    game: { name: game.name, route: game.route, noun: game.noun },
    tagline: guides[params.game]?.tagline ?? '',
    puzzles
  }
}
