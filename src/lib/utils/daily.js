const EPOCH = new Date('2025-01-01T00:00:00Z').getTime()

// Puzzle counts before new puzzles were appended in December 2026. Days before
// GROWTH_DAY keep the original `day % count` pick, so past puzzles and the
// archive never change. From GROWTH_DAY on, each game plays its new puzzles
// first and then carries on through the original list from where it was.
export const LEGACY_COUNTS = {
  whodunit: 111, sportle: 101, physicsle: 101, datele: 117,
  languagle: 76, statele: 127, capitdle: 196, distantle: 76
}
export const GROWTH_DAY = Math.floor((Date.UTC(2026, 11, 22) - EPOCH) / 86400000) // Dec 22, 2026 UTC

// Later additions, one step per batch: from `day` on, the puzzles after the first
// `count` are played first, and then the older order carries on where it was. To add
// more to a game that has been extended before, add a step dated a few days after the
// release, with the number of puzzles before the addition. Never change an old step.
const LATER_STEPS = {
  physicsle: [{ day: Math.floor((Date.UTC(2027, 0, 4) - EPOCH) / 86400000), count: 111 }]
}

// Games that started later. Their first puzzle number, and no earlier ones can be played.
export const FIRST_PUZZLE = { 'more-or-less': 732 } // Jan 2, 2027 UTC

function utcDaysSinceEpoch() {
  const now = new Date()
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  return Math.floor((today - EPOCH) / 86400000)
}

// Index of the puzzle for a given day number (days since EPOCH).
export function indexForDay(day, total, game, steps = LATER_STEPS[game] ?? []) {
  const step = steps.at(-1)
  if (step && total > step.count) {
    const older = d => indexForDay(d, step.count, game, steps.slice(0, -1))
    if (day < step.day) return older(day)
    const t = (day - step.day) % total, added = total - step.count
    return t < added ? step.count + t : older(step.day + t - added)
  }
  const legacy = game ? LEGACY_COUNTS[game] : undefined
  if (!legacy || day < GROWTH_DAY || total <= legacy) {
    const n = legacy && day < GROWTH_DAY ? legacy : total
    const d = day - ((FIRST_PUZZLE[game] ?? 1) - 1)
    return ((d % n) + n) % n
  }
  // New order: the added puzzles, then the original ones starting where the old cycle was.
  const added = total - legacy
  const t = (day - GROWTH_DAY) % total
  if (t < added) return legacy + t
  return (GROWTH_DAY + (t - added)) % legacy
}

export function getDailyIndex(total, game) {
  return indexForDay(utcDaysSinceEpoch(), total, game)
}

export function getDailyNumber() {
  return utcDaysSinceEpoch() + 1
}

export function getTodayKey() {
  const d = new Date()
  return `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}-${d.getUTCDate()}`
}
