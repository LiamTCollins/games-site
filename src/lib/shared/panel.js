// The results panel shown when a game ends: how everyone did, your record, and
// your week. Shared by daily-le, Popdle and Quotedle. Returns HTML; panel.css
// styles it. All inputs are numbers or our own labels, never text from a visitor.
//
// Results are counted in buckets 1 to 9. In guessing games the bucket is the number
// of guesses (or clues) used, and MISS means not solved. The timing games use TIMING.
import { COUNTED } from './share.js'
export const MISS = 9
export const TIMING = [25, 50, 100, 200, 400, 700, 1000] // ms off; bucket 8 is anything above
export const timingBucket = ms => { const i = TIMING.findIndex(t => ms <= t); return i < 0 ? 8 : i + 1 }
export const ENOUGH = 20 // players needed before a comparison means anything

const sum = a => a.reduce((x, y) => x + y, 0)
export const labelsFor = (game, max) => game === 'reaction' || game === 'blindtap'
  ? [...TIMING.map(t => t + ''), '1s+'].map((l, i) => [i + 1, l])
  : COUNTED.has(game) ? [[MISS, '0-2'], ...[8, 7, 6, 5, 4, 3, 2, 1].map(b => [b, 11 - b + ''])]
  : [...Array.from({ length: max }, (_, i) => [i + 1, i + 1 + '']), [MISS, '✗']]

// Share of players who did strictly worse, and share with the same result.
export function rank(counts, bucket) {
  const total = sum(counts)
  return { total, better: total ? Math.round(100 * sum(counts.slice(bucket)) / total) : 0, same: total ? Math.round(100 * counts[bucket - 1] / total) : 0 }
}

// { pct, day } for the share text: how many players this result beats, and whether that is
// that day's crowd or everyone so far. Null for a miss or when too few people have played.
export function standing(r, bucket) {
  const counts = [r?.today, r?.all].find(c => c && sum(c) >= ENOUGH)
  return counts && bucket !== MISS ? { pct: rank(counts, bucket).better, day: counts === r.today } : null
}

// history: { [day]: bucket } for this browser. Timing games count as won under 400 ms,
// and the ten-question game from six right.
export function record(game, history, today) {
  const won = b => b !== undefined && (game === 'reaction' || game === 'blindtap' || COUNTED.has(game) ? b <= 5 : b !== MISS)
  const days = Object.keys(history).map(Number).sort((a, b) => a - b)
  let streak = 0, best = 0, run = 0
  days.forEach((d, i) => { run = won(history[d]) ? (days[i - 1] === d - 1 ? run + 1 : 1) : 0; best = Math.max(best, run) })
  for (let d = history[today] === undefined ? today - 1 : today; won(history[d]); d--) streak++
  return { played: days.length, wins: days.filter(d => won(history[d])).length, streak, best, week: Array.from({ length: 7 }, (_, i) => { const d = today - 6 + i; return { day: d, state: history[d] === undefined ? '' : won(history[d]) ? 'won' : 'lost' } }) }
}

const GOALS = [3, 7, 14, 30, 50, 100, 200, 365]
function streakLine(n, counted) {
  if (GOALS.includes(n)) return `${n} days in a row. That is a milestone.`
  const next = GOALS.find(g => g > n)
  if (!n && counted) return 'Get six or more right tomorrow to start a streak.'
  if (!n) return 'Solve tomorrow\'s to start a streak.'
  return next ? `${next - n} more ${next - n === 1 ? 'day' : 'days'} to a ${next}-day streak.` : `${n} days in a row!`
}

// o: { game, max, bucket, today, all, stats, unit }
//   today / all: nine counts from the server, or null while loading or offline
//   past: true for an old puzzle
//   stats: { played, wins, streak, best, week }; dayName(day) gives a weekday letter
export function panelHTML(o) {
  const counted = COUNTED.has(o.game), won = counted || o.bucket !== MISS
  const src = o.today && sum(o.today) >= ENOUGH ? 'today' : o.all && sum(o.all) >= ENOUGH ? 'all' : null
  let top = ''
  if (src) {
    const counts = o[src], k = rank(counts, o.bucket), when = o.past ? 'that day' : 'today', who = src === 'today' ? `of players ${when}` : 'of all players so far'
    const peak = Math.max(...counts, 1)
    const line = !won ? `You are not alone: ${k.same}% missed ${src === 'today' ? 'this one' : 'theirs'}` : k.better > 0 ? 'You did better than' : 'Everyone matched you or did better'
    top = `<div class="rp-top">
      ${won && k.better > 0 ? `<p class="rp-lead">${line}</p><p class="rp-big"><span data-count="${k.better}">${k.better}</span>%</p><p class="rp-lead">${who}</p>` : `<p class="rp-lead rp-solo">${line}</p>`}
      <div class="rp-bars" role="img" aria-label="How players did. ${labelsFor(o.game, o.max).map(([b, l]) => `${b === MISS && !counted ? 'Missed' : l}: ${Math.round(100 * counts[b - 1] / k.total)}%`).join(', ')}">
        ${labelsFor(o.game, o.max).map(([b, l], i) => { const pct = Math.round(100 * counts[b - 1] / k.total); return `<div class="rp-col${b === o.bucket ? ' me' : ''}"><span class="rp-pct">${pct}%</span><i style="--h:${(100 * counts[b - 1] / peak).toFixed(1)}%;--d:${i * 60}ms"></i><b>${l}</b></div>` }).join('')}
      </div>
      <p class="rp-note">${o.unit} · ${k.total.toLocaleString('en-US')} ${src === 'today' ? `players ${when}` : 'games played'} · yours is highlighted</p>
    </div>`
  } else if (o.today && !o.past) {
    const n = Math.max(1, sum(o.today))
    top = `<div class="rp-top"><p class="rp-lead">${n === 1 ? 'You are the first to finish this puzzle.' : `You are one of the first ${n} to finish this puzzle.`}</p><p class="rp-note">The comparison with other players appears once ${ENOUGH} people have finished.</p></div>`
  }
  const s = o.stats
  const mine = s ? `<dl class="rp-stats">
      ${[[s.played, 'Played'], [s.played ? Math.round(100 * s.wins / s.played) + '%' : '0%', counted ? '6 or more' : 'Solved'], [s.streak, 'Streak'], [s.best, 'Best']].map(([v, l]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}
    </dl>
    <div class="rp-week" aria-label="Your last seven days">${s.week.map(d => `<span class="${d.state}${d.day === o.day ? ' now' : ''}"><i>${d.state === 'won' ? '✓' : d.state === 'lost' ? '✗' : ''}</i>${o.dayName(d.day)}</span>`).join('')}</div>
    <p class="rp-streak">${streakLine(s.streak, counted)}</p>` : ''
  return top + mine
}

export const confettiHTML = () => `<div class="rp-confetti" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${['#285b7a', '#e5ab3b', '#c8573b', '#5b9169', '#eec3ae'][i % 5]};animation-delay:${(i * 53) % 700}ms;--x:${((i * 71) % 80) - 40}px;--r:${(i * 97) % 720}deg"></i>`).join('')}</div>`

// Counts the big number up from zero.
export function animateCount(root) {
  const el = root?.querySelector('[data-count]')
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const to = +el.dataset.count, t0 = performance.now()
  const step = t => { const k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(to * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step) }
  requestAnimationFrame(step)
}

// Sends one result and returns { today, all }, or null if anything goes wrong.
// `score` is left out to read the numbers without adding to them.
export async function fetchResults(base, game, day, bucket) {
  try {
    const res = bucket
      ? await fetch(`${base}/api/results`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ game, day, bucket }), keepalive: true })
      : await fetch(`${base}/api/results?game=${game}&day=${day}`)
    return res.ok ? await res.json() : null
  } catch { return null }
}
