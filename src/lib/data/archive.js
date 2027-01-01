// Past-puzzle archive. Every game picks its daily puzzle deterministically from
// the number of UTC days since EPOCH (see $lib/utils/daily.js), so any past day's
// puzzle can be reconstructed here without storing anything.
import { people } from './whodunit.js'
import { sports } from './sportle.js'
import { phenomena } from './physicsle.js'
import { events } from './datele.js'
import { languages } from './languagle.js'
import { cities as stateCities } from './statele.js'
import { elements } from './elemently.js'
import { capitals } from './capitdle.js'
import { days as comparisons } from './more-or-less.js'
import { physicsNotes } from './physics-notes.js'
import { sportNotes } from './sport-notes.js'
import { languageNotes } from './language-notes.js'
import { haversineKm, getDailyPair } from './distantle.js'

const EPOCH = Date.UTC(2025, 0, 1)
const DAY_MS = 86400000
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December']

export function daysSinceEpoch(now = new Date()) {
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  return Math.floor((today - EPOCH) / DAY_MS)
}

export function formatDay(day) {
  const d = new Date(EPOCH + day * DAY_MS)
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`
}

import { indexForDay, FIRST_PUZZLE } from '../utils/daily.js'

const pick = (arr, day, game) => arr[indexForDay(day, arr.length, game)]

// Each entry(day) returns { title, subtitle?, snippet?, details: string[], explain? }
export const archiveGames = {
  'more-or-less': {
    name: 'More or Less', route: '/more-or-less', noun: 'set of ten questions',
    entry: day => {
      const qs = pick(comparisons, day, 'more-or-less')
      return { title: 'Ten comparisons', details: qs.map(([q, a, fact]) => `${q} ${a === 'more' ? 'More' : 'Less'}. ${fact}`) }
    }
  },
  whodunit: {
    name: 'Whodunit', route: '/whodunit', noun: 'famous person',
    entry: day => { const p = pick(people, day, 'whodunit'); return { title: p.answer, details: p.clues } }
  },
  sportle: {
    name: 'Sportle', route: '/sportle', noun: 'sport',
    entry: day => { const p = pick(sports, day, 'sportle'); return { title: p.answer, details: p.clues, explain: sportNotes[p.answer] } }
  },
  physicsle: {
    name: 'Physicsle', route: '/physicsle', noun: 'physics phenomenon',
    entry: day => { const p = pick(phenomena, day, 'physicsle'); return { title: p.answer, details: p.clues, explain: physicsNotes[p.answer] } }
  },
  datele: {
    name: 'Datele', route: '/datele', noun: 'historical date',
    entry: day => {
      const p = pick(events, day, 'datele')
      return {
        title: p.event,
        subtitle: `${MONTHS[p.month - 1]}${p.day && !p.dayUnknown ? ' ' + p.day : ''}, ${p.year}`,
        details: p.hint ? [p.hint] : []
      }
    }
  },
  languagle: {
    name: 'Languagle', route: '/languagle', noun: 'language',
    entry: day => { const p = pick(languages, day, 'languagle'); return { title: p.answer, snippet: p.snippet, details: p.clues, explain: languageNotes[p.answer] } }
  },
  statele: {
    name: 'Statele', route: '/statele', noun: 'US state',
    entry: day => {
      const p = pick(stateCities, day, 'statele')
      return { title: `${p.city}, ${p.state}`, details: p.clues || [] }
    }
  },
  elemently: {
    name: 'Elemently', route: '/elemently', noun: 'element',
    entry: day => {
      const p = pick(elements, day)
      const place = p.group ? `period ${p.period}, group ${p.group}` : `period ${p.period} (lanthanide or actinide series)`
      return {
        title: `${p.name} (${p.symbol})`,
        subtitle: `Atomic number ${p.number}`,
        details: [`${p.name} sits in ${place} of the periodic table.`]
      }
    }
  },
  capitdle: {
    name: 'Capitdle', route: '/capitdle', noun: 'capital city',
    entry: day => {
      const p = pick(capitals, day, 'capitdle')
      return { title: `${p.answer}`, subtitle: `Capital of ${p.country}`, details: [] }
    }
  },
  distantle: {
    name: 'Distantle', route: '/distantle', noun: 'distance',
    entry: day => {
      const [a, b] = getDailyPair(day)
      const km = Math.round(haversineKm(a, b))
      return {
        title: `${a.name} to ${b.name}`,
        subtitle: `${km.toLocaleString('en-US')} km (${Math.round(km * 0.621371).toLocaleString('en-US')} miles)`,
        details: [`Measured as the great-circle distance, the shortest path between the two cities over the surface of the Earth.`]
      }
    }
  }
}

export const ARCHIVE_DAYS = 30

// Past puzzles for a game, newest first, never including today's puzzle.
export function recentPuzzles(gameId, count = ARCHIVE_DAYS, now = new Date()) {
  const game = archiveGames[gameId]
  if (!game) return []
  const today = daysSinceEpoch(now)
  const out = []
  for (let day = today - 1; day >= Math.max((FIRST_PUZZLE[gameId] ?? 1) - 1, today - count); day--) {
    out.push({ day, number: day + 1, date: formatDay(day), ...game.entry(day) })
  }
  return out
}

export function yesterdayPuzzle(gameId, now = new Date()) {
  return recentPuzzles(gameId, 1, now)[0] ?? null
}
