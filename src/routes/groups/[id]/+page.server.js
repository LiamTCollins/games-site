import { groupInfo } from '$lib/server/groups.js'

export const prerender = false

// Only the group's name, so that the link says which group it is when it is shared.
export async function load({ params, platform, setHeaders }) {
  setHeaders({ 'cache-control': 'no-store', 'referrer-policy': 'same-origin' })
  try {
    return { id: params.id, name: (await groupInfo(platform.env.DB, params.id))?.name ?? null }
  } catch {
    return { id: params.id, name: null }
  }
}
