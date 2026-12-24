// Friend groups, browser side. A random private key stands in for an account. It is only
// made when someone creates or joins a group, and nothing is sent to groups before that.
import { games } from '$lib/data/games.js'
import { getDailyNumber } from './daily.js'
import { loadHistory } from './results.js'

const KEY = 'dailyle_player'
let unsaved = null // for browsers that block storage

export function myToken() {
  try { return localStorage.getItem(KEY) ?? unsaved } catch { return unsaved }
}
export function setToken(token) {
  unsaved = token
  try { localStorage.setItem(KEY, token) } catch {}
}
export const validToken = t => /^[\w-]{20,64}$/.test(t ?? '')
const makeToken = () => [...crypto.getRandomValues(new Uint8Array(20))].map(b => b.toString(16).padStart(2, '0')).join('')

export const groupUrl = id => `https://daily-le.com/groups/${id}`
export const inviteText = (name, id) => `Join my daily-le group "${name}". Quick daily puzzles, and we see who wins.\n${groupUrl(id)}`

// Today's finished games in this browser. `extra` is one that has only just ended.
function todaysResults(extra) {
  const day = getDailyNumber(), found = {}
  for (const g of games) {
    const bucket = loadHistory(g.id).days[day]
    if (bucket) found[g.id] = { game: g.id, day, bucket }
  }
  if (extra) found[extra.game] = extra
  return Object.values(found)
}

async function read(res) {
  let data = null
  try { data = await res.json() } catch {}
  if (!res.ok || !data) throw new Error(data?.error ?? 'Something went wrong. Please try again.')
  return data
}

async function call(body) {
  let res
  try {
    res = await fetch('/api/groups', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
  } catch { throw new Error('No connection. Please try again.') }
  return read(res)
}

// Creating or joining makes the key, but only keeps it if it worked.
async function enter(body) {
  const token = myToken() ?? makeToken()
  const data = await call({ ...body, token, results: todaysResults() })
  setToken(token)
  return data
}
export const createGroup = (name, nick) => enter({ action: 'create', name, nick })
export const joinGroup = (id, nick) => enter({ action: 'join', id, nick })
export const leaveGroup = id => call({ action: 'leave', token: myToken(), id })
export const removeMember = (id, member) => call({ action: 'remove', token: myToken(), id, member })

export async function loadBoard(id) {
  const token = myToken()
  let res
  try { res = await fetch(`/api/groups?id=${id}`, { headers: token ? { 'x-player': token } : {} }) } catch { throw new Error('No connection. Please try again.') }
  return read(res)
}

// Sends today's results to your groups and says where you stand in each. Safe to repeat.
export async function syncGroups(extra) {
  const token = myToken()
  if (!token) return []
  try { return (await call({ action: 'scores', token, results: todaysResults(extra) })).groups } catch { return null }
}

export const ordinal = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')
export const standingLine = g => !g.rank ? `${g.played} of ${g.of} played today` : g.of === 1 ? 'Only you so far. Invite someone!' : `You are ${ordinal(g.rank)} of ${g.of} today`
