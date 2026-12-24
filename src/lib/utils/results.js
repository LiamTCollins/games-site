// Remembers how each day went in this browser, and swaps results with the server
// so the panel can show how everyone else did.
import { fetchResults, record } from '$lib/shared/panel.js'
import { getDailyNumber } from './daily.js'
import { loadStreak } from './storage.js'

const KEEP = 400 // days
const key = id => `dailyle_hist_${id}`

// { [puzzle number]: bucket }. Bucket 0 is a win from before results were recorded.
export function loadHistory(id) {
  try {
    const saved = JSON.parse(localStorage.getItem(key(id)))
    if (saved) return saved
  } catch {}
  const s = loadStreak(id), days = {}
  if (s.last !== undefined) for (let i = 0; i < s.current; i++) days[s.last + 1 - i] = 0
  return { days, sent: 0 }
}

function save(id, h) {
  const old = Object.keys(h.days).map(Number).sort((a, b) => b - a).slice(KEEP)
  for (const d of old) delete h.days[d]
  try { localStorage.setItem(key(id), JSON.stringify(h)) } catch {}
}

export function myRecord(id) {
  return record(id, loadHistory(id).days, getDailyNumber())
}

// Call when the results open. Sends today's result once, then only reads.
export async function syncResults(id, play, bucket) {
  if (play.past) return fetchResults('', id, play.number)
  const h = loadHistory(id)
  h.days[play.number] = bucket
  const first = h.sent !== play.number
  if (first) h.sent = play.number
  save(id, h)
  const got = await fetchResults('', id, play.number, first ? bucket : undefined)
  if (!got && first) { h.sent = 0; save(id, h) } // try again next time
  return got
}
