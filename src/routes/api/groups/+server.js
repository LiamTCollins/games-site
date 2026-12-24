// Friend groups. GET ?id= returns a group's board; POST { action, token, ... } changes things.
// The token is the player's private key. It is only ever sent in a header or a body.
import { json } from '@sveltejs/kit'
import { GroupError, addScores, board, createGroup, joinGroup, leaveGroup, myGroups, playerId, removeMember, validId } from '$lib/server/groups.js'

export const prerender = false
const headers = { 'cache-control': 'no-store' }
const say = (error, status) => json({ error }, { status, headers })

async function run(platform, work) {
  const db = platform?.env?.DB
  if (!db) return say('Groups are not available right now.', 503)
  try {
    return json(await work(db), { headers })
  } catch (e) {
    if (e instanceof GroupError) return say(e.message, e.status)
    console.error('groups', e)
    return say('Groups are not available right now.', 503)
  }
}

export const GET = ({ request, url, platform }) => run(platform, async db => {
  const found = await board(db, url.searchParams.get('id'), await playerId(request.headers.get('x-player')))
  if (!found) throw new GroupError('This group does not exist any more.', 404)
  return found
})

export async function POST({ request, platform }) {
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) return say('forbidden', 403)
  let b = null
  try { b = await request.json() } catch {}
  const player = await playerId(b?.token)
  if (!player) return say('bad request', 400)
  if (['join', 'leave', 'remove'].includes(b.action) && !validId(b.id)) return say('This group does not exist any more.', 404)
  return run(platform, async db => {
    if (b.action === 'create') {
      const id = await createGroup(db, player, b.name, b.nick)
      await addScores(db, player, b.results)
      return { id }
    }
    if (b.action === 'join') {
      await joinGroup(db, player, b.id, b.nick)
      await addScores(db, player, b.results)
      return board(db, b.id, player)
    }
    if (b.action === 'leave') { await leaveGroup(db, player, b.id); return { ok: true } }
    if (b.action === 'remove') { await removeMember(db, player, b.id, b.member); return board(db, b.id, player) }
    if (b.action === 'scores') { await addScores(db, player, b.results); return { groups: await myGroups(db, player) } }
    throw new GroupError('bad request')
  })
}
