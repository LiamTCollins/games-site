// Share text and challenge links. Shared by daily-le,
// Popdle and Quotedle, like panel.js.
//
// A challenge link carries ?vs=<score>: guesses used, 9 for "not solved", or the
// number of ms off in the timing games. Whoever opens it sees what to beat.
const TIMED = new Set(['reaction', 'blindtap'])

// Ten questions. Bucket 1 is ten right, bucket 2 nine, and so on to 8. Bucket 9 is two or fewer.
export const COUNTED = new Set(['more-or-less'])
export const countBucket = right => Math.min(9, 11 - right)
const rightText = b => b === 9 ? '2 or fewer' : `${11 - b}`

export function readChallenge(game, params) {
  const raw = params.get('vs') ?? ''
  if (!/^\d{1,5}$/.test(raw)) return null
  const n = Number(raw)
  return TIMED.has(game) || (n >= 1 && n <= 9) ? n : null
}

export function challengeLine(game, vs) {
  if (TIMED.has(game)) return `A friend was ${vs} ms off. Can you get closer?`
  if (COUNTED.has(game)) return `A friend got ${rightText(vs)} out of 10 right. Can you beat that?`
  return vs === 9 ? 'A friend could not solve this one. Can you?' : `A friend solved this in ${vs}. Can you beat that?`
}

export function outcomeLine(game, vs, mine) {
  const say = v => TIMED.has(game) ? `${v} ms off` : COUNTED.has(game) ? `${rightText(v)} right` : v === 9 ? 'not solved' : `in ${v}`
  const both = `You: ${say(mine)}. Your friend: ${say(vs)}.`
  return `${mine < vs ? 'You beat your friend!' : mine === vs ? 'A tie with your friend.' : 'Your friend wins this one.'} ${both}`
}

// head: "Capitdle #722 2/4", grid: emoji rows, pct: share of players beaten (or null)
export function shareText({ head, grid, pct, streak, url }) {
  const extra = [pct > 0 ? `Better than ${pct}% of players` : '', streak > 1 ? `🔥 ${streak}-day streak` : ''].filter(Boolean).join(' · ')
  return [head, grid, extra, `Can you beat me? ${url}`].filter(Boolean).join('\n')
}

// Phones get the share sheet. Everything else copies. Returns 'shared', 'copied' or ''.
export async function sendText(text) {
  if (navigator.share && matchMedia('(pointer: coarse)').matches) {
    try { await navigator.share({ text }); return 'shared' } catch (e) { if (e.name === 'AbortError') return '' }
  }
  try { await navigator.clipboard.writeText(text); return 'copied' } catch { return '' }
}
