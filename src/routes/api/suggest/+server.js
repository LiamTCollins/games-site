import { json } from '@sveltejs/kit'
import { addSuggestion } from '$lib/server/suggest.js'
import { cors, foreign, preflight } from '$lib/server/cors.js'

export const prerender = false
export const OPTIONS = preflight

export async function POST({ request, platform }) {
  if (foreign(request)) return json({ error: 'forbidden' }, { status: 403 })
  const headers = cors(request)
  let b = null
  try { b = await request.json() } catch {}
  // People never see the `site` field, so whatever fills it in is a script.
  if (b?.site) return json({ ok: true }, { headers })
  const db = platform?.env?.DB
  if (!db) return json({ error: 'not available' }, { status: 503, headers })
  try {
    const r = await addSuggestion(db, b?.game, b?.text)
    return r === 'ok' ? json({ ok: true }, { headers }) : json({ error: r }, { status: r === 'full' ? 429 : 400, headers })
  } catch (e) {
    console.error('suggest', e)
    return json({ error: 'not available' }, { status: 503, headers })
  }
}
