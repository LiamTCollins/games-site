// How everyone did. GET reads the counts, POST adds one result and returns them.
// Needs a D1 database bound to the Pages project as DB. Without it this answers
// 503 and the games leave the comparison out.
import { json } from '@sveltejs/kit'
import { addResult, readResults, readableDay, validBucket, validGameDay } from '$lib/server/results.js'

export const prerender = false

const ALLOWED = ['https://popdle.com', 'https://www.popdle.com', 'https://playquotedle.com', 'https://www.playquotedle.com']
const cors = request => {
  const origin = request.headers.get('origin')
  return { vary: 'origin', 'cache-control': 'no-store', ...(ALLOWED.includes(origin) ? { 'access-control-allow-origin': origin } : {}) }
}

export const OPTIONS = ({ request }) => new Response(null, {
  status: 204,
  headers: { ...cors(request), 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' }
})

async function answer(request, platform, game, day, bucket) {
  const headers = cors(request)
  const ok = bucket === undefined ? readableDay(game, day) : validGameDay(game, day) && validBucket(bucket)
  if (!ok) return json({ error: 'bad request' }, { status: 400, headers })
  const db = platform?.env?.DB
  if (!db) return json({ error: 'not available' }, { status: 503, headers })
  try {
    if (bucket !== undefined) await addResult(db, game, day, bucket)
    return json(await readResults(db, game, day), { headers })
  } catch (e) {
    console.error('results', e)
    return json({ error: 'not available' }, { status: 503, headers })
  }
}

export const GET = ({ request, url, platform }) => answer(request, platform, url.searchParams.get('game'), Number(url.searchParams.get('day')))

export async function POST({ request, platform }) {
  // Only our own pages may add results.
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin && !ALLOWED.includes(origin)) return json({ error: 'forbidden' }, { status: 403 })
  let body = null
  try { body = await request.json() } catch {}
  return answer(request, platform, body?.game, body?.day, body?.bucket ?? null)
}
