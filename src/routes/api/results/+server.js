// How everyone did. GET reads the counts, POST adds one result and returns them.
// Needs a D1 database bound to the Pages project as DB. Without it this answers
// 503 and the games leave the comparison out.
import { json } from '@sveltejs/kit'
import { addResult, readResults, readableDay, validBucket, validGameDay } from '$lib/server/results.js'
import { cors, foreign, preflight } from '$lib/server/cors.js'

export const prerender = false

export const OPTIONS = preflight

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
  if (foreign(request)) return json({ error: 'forbidden' }, { status: 403 })
  let body = null
  try { body = await request.json() } catch {}
  return answer(request, platform, body?.game, body?.day, body?.bucket ?? null)
}
