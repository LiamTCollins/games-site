<script>
  import { onMount } from 'svelte'
  import Seo from '$lib/components/Seo.svelte'
  import { physicsGroups } from '$lib/data/physics-notes.js'
  import { topicById, slug } from '$lib/data/physics-topics.js'

  const total = physicsGroups.reduce((n, g) => n + Object.keys(g.notes).length, 0)

  // The explanations used to be on this page. Send old links such as /physics#gravity on.
  onMount(() => {
    const id = location.hash.slice(1)
    if (!id) return
    for (const g of physicsGroups) {
      if (g.id === id) return location.replace(`/physics/${id}`)
      if (Object.keys(g.notes).some(n => slug(n) === id)) return location.replace(`/physics/${g.id}#${id}`)
    }
  })
</script>

<Seo path="/physics" title="Physics in Plain Language: {total} Ideas Explained | daily-le.com" description="Short, plain explanations of {total} physics ideas in eight topics, from friction and rainbows to black holes, each with a practice game." image="physicsle" crumbs={[['Physics', '/physics']]} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-2xl mx-auto">
    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <a href="/articles" class="text-xs text-slate-500 hover:text-slate-300">All articles</a>
    </div>
    <h1 class="text-3xl font-bold text-white mb-2">Physics in Plain Language</h1>
    <p class="text-slate-400 leading-relaxed mb-4">
      These are the {total} answers that can come up in <a href="/physicsle">Physicsle</a>, sorted into eight topics.
      Each one is explained in a paragraph, with no equations to work through. Every topic page also has a practice
      game, or you can <a href="/physicsle/practice">practice all of them mixed together</a>.
    </p>
    {#each physicsGroups as g}
      <section>
        <h2><a href="/physics/{g.id}">{topicById[g.id].title}</a></h2>
        <p class="text-slate-300 leading-relaxed">{topicById[g.id].intro[0]}</p>
        <ul>{#each Object.keys(g.notes) as n}<li><a href="/physics/{g.id}#{slug(n)}">{n}</a></li>{/each}</ul>
      </section>
    {/each}
  </div>
</main>

<style>
  section { padding: 1.4rem 0; border-top: 1px solid var(--rule); }
  h2 { font-size: 1.4rem; margin-bottom: 0.4rem; }
  p a, h2 a { color: var(--accent); font-weight: 600; }
  ul { display: flex; flex-wrap: wrap; gap: 0.35rem 1rem; margin-top: 0.8rem; padding: 0; list-style: none; font-size: 0.9rem; }
  ul a { color: var(--ink-soft); text-decoration: underline; text-decoration-color: var(--rule); text-underline-offset: 3px; }
  ul a:hover { color: var(--accent); }
</style>
