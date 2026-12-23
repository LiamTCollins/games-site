import { get } from 'svelte/store'
import { page } from '$app/stores'
import { getDailyNumber, getTodayKey } from './daily.js'

const EPOCH = Date.UTC(2025, 0, 1)

export function dateOfPuzzle(number) {
  return new Date(EPOCH + (number - 1) * 86400000)
    .toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
}

// Which past puzzle a URL asks for (?puzzle=700), or null for today's.
export function pastNumber(url) {
  const raw = url.searchParams.get('puzzle') ?? ''
  const n = /^\d{1,6}$/.test(raw) ? Number(raw) : 0
  return n >= 1 && n < getDailyNumber() ? n : null
}

// Where a game's progress is stored. Past puzzles get their own entry, so they
// never touch today's game or the streak.
export const storeId = (gameId, past) => (past ? `${gameId}_p${past}` : gameId)

// Call while a game component is being created.
export function getPlay(gameId) {
  const past = pastNumber(get(page).url)
  const number = past ?? getDailyNumber()
  return { past: Boolean(past), number, day: number - 1, key: past ? 'past' : getTodayKey(), store: storeId(gameId, past) }
}
