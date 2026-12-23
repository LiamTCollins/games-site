import { getDailyNumber } from './daily.js'

const DAY_MS = 86400000
const EPOCH = Date.UTC(2025, 0, 1)

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

export const loadGameState = id => read(`dailyle_${id}`)

export const saveGameState = (id, state) => write(`dailyle_${id}`, state)

// A saved game is finished unless it says `done: false`. Saves from before
// December 2026 were only written at the end and have no `done` field.
export const isFinished = (state, key) => state?.date === key && state.done !== false

// Streak = days in a row won. `last` is the day (since Jan 1, 2025) of the last finished game.
export function loadStreak(gameId, day = getDailyNumber() - 1) {
  const s = { current: 0, best: 0, ...read(`dailyle_streak_${gameId}`) }
  if (s.last === undefined && s.current > 0) {
    // Older streaks did not record the day, so take it from the last saved game.
    const m = /^(\d+)-(\d+)-(\d+)$/.exec(loadGameState(gameId)?.date ?? '')
    if (m) {
      s.last = Math.round((Date.UTC(+m[1], m[2] - 1, +m[3]) - EPOCH) / DAY_MS)
      write(`dailyle_streak_${gameId}`, s)
    }
  }
  if (s.last !== undefined && s.last < day - 1) s.current = 0
  return s
}

export function updateStreak(gameId, won, play) {
  const s = loadStreak(gameId, play.day)
  if (play.past || s.last === play.day) return s
  s.current = won ? s.current + 1 : 0
  s.best = Math.max(s.best, s.current)
  s.last = play.day
  write(`dailyle_streak_${gameId}`, s)
  return s
}
