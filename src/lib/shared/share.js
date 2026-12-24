// Share text, challenge links and the picture people can post. Shared by daily-le,
// Popdle and Quotedle, like panel.js.
//
// A challenge link carries ?vs=<score>: guesses used, 9 for "not solved", or the
// number of ms off in the timing games. Whoever opens it sees what to beat.
const TIMED = new Set(['reaction', 'blindtap'])

export function readChallenge(game, params) {
  const raw = params.get('vs') ?? ''
  if (!/^\d{1,5}$/.test(raw)) return null
  const n = Number(raw)
  return TIMED.has(game) || (n >= 1 && n <= 9) ? n : null
}

export function challengeLine(game, vs) {
  if (TIMED.has(game)) return `A friend was ${vs} ms off. Can you get closer?`
  return vs === 9 ? 'A friend could not solve this one. Can you?' : `A friend solved this in ${vs}. Can you beat that?`
}

export function outcomeLine(game, vs, mine) {
  const say = v => TIMED.has(game) ? `${v} ms off` : v === 9 ? 'not solved' : `in ${v}`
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

const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src })

// o: { svg, css, won, name, date, headline, big, grid, pct, who, streak, site }
//   big: the score in large type, used until there is a percentage to show
export async function drawCard(o) {
  const W = 1080, H = 1350, c = document.createElement('canvas'), x = c.getContext('2d')
  c.width = W; c.height = H
  await document.fonts?.ready
  const serif = (s, w = 700) => `${w} ${s}px Fraunces, Georgia, serif`, sans = (s, w = 500) => `${w} ${s}px "Hanken Grotesk", system-ui, sans-serif`
  const put = (t, y, font, color) => { x.font = font; x.fillStyle = color; x.fillText(t, W / 2, y, W - 120) }
  x.fillStyle = '#f7f4ec'; x.fillRect(0, 0, W, H)
  // The scene is an SVG that takes its state from CSS, so give the picture its own copy.
  const svg = o.svg.replace(/&(?!\w+;)/g, '&amp;').replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="360" class="scene ${o.won ? 'won' : 'lost'}" style="--p:1;border:0;border-radius:0;aspect-ratio:auto" `).replace('>', () => `><style>${o.css}</style>`)
  try { x.drawImage(await load('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)), 0, 0, W, 360) } catch {}
  x.textAlign = 'center'
  put(o.name, 480, serif(92), '#21201c')
  put(o.date, 536, sans(34), '#6f6a60')
  put(o.pct > 0 && o.big ? `${o.headline} ${o.big}`.trim() : o.headline, 640, sans(48, 700), '#21201c')
  const rows = (o.grid || '').split('\n').filter(Boolean).slice(0, 6)
  if (o.pct > 0) {
    put('Better than', 750, sans(38), '#54504a')
    put(o.pct + '%', 905, serif(180), '#285b7a')
    put(o.who, 970, sans(38), '#54504a')
    if (rows.length === 1) put(rows[0], 1065, '56px sans-serif', '#21201c')
  } else {
    const many = rows.length > 1
    if (o.big) put(o.big, many ? 800 : 860, serif(many ? 150 : 190), '#285b7a')
    rows.forEach((g, i) => put(g, many ? 870 + i * 46 : o.big ? 1010 : 880, `${many ? 42 : 76}px sans-serif`, '#21201c'))
  }
  if (o.streak > 1) put(`🔥 ${o.streak}-day streak`, 1150, sans(40, 700), '#8a5f0c')
  x.fillStyle = '#285b7a'; x.fillRect(0, 1210, W, 140)
  put(`Can you beat me?  ${o.site}`, 1296, sans(46, 700), '#fffdf9')
  return new Promise(ok => c.toBlob(ok, 'image/png'))
}

// Offers the picture in the phone's share sheet, or downloads it.
export async function sendCard(blob, name, text) {
  const file = new File([blob], `${name}.png`, { type: 'image/png' })
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], text }) } catch {}
    return
  }
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob); a.download = file.name; a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 5000)
}
