import { articles } from '$lib/data/articles.js'
import { error } from '@sveltejs/kit'

export const prerender = true

export function entries() {
  return Object.keys(articles).map(slug => ({ slug }))
}

export function load({ params }) {
  const article = articles[params.slug]
  if (!article) throw error(404, 'Article not found')
  const more = Object.entries(articles)
    .filter(([slug]) => slug !== params.slug)
    .map(([slug, a]) => ({ slug, title: a.title }))
  return { slug: params.slug, article, more }
}
