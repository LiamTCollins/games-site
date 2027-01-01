import { error } from '@sveltejs/kit'
import { topics } from '$lib/data/physics-topics.js'

export const prerender = true
export const entries = () => topics.map(t => ({ topic: t.id }))
export function load({ params }) {
  if (!topics.some(t => t.id === params.topic)) error(404, 'No such topic')
  return { topic: params.topic }
}
