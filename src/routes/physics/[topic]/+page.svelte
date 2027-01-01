<script>
  import Seo from '$lib/components/Seo.svelte'
  import PhysicsPractice from '$lib/components/PhysicsPractice.svelte'
  import { physicsGroups } from '$lib/data/physics-notes.js'
  import { topics, topicById, slug } from '$lib/data/physics-topics.js'

  export let data
  $: t = topicById[data.topic]
  $: notes = Object.entries(physicsGroups.find(g => g.id === data.topic).notes)
  $: others = topics.filter(x => x.id !== data.topic)
</script>

<Seo path="/physics/{t.id}" title="{t.title} Quiz: {notes.length} Physics Ideas Explained" description="Practice {t.title.toLowerCase()} with a free guessing game, then read a short, plain explanation of all {notes.length} ideas, from {notes[0][0]} to {notes.at(-1)[0]}." image="physicsle" crumbs={[['Physics', '/physics'], [t.title, `/physics/${t.id}`]]} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-2xl mx-auto">
    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <a href="/physics" class="back-btn">All topics</a>
    </div>
    <h1 class="text-3xl font-bold text-white mb-3">{t.title}</h1>
    {#each t.intro as p}<p class="text-slate-300 leading-relaxed mb-3">{p}</p>{/each}

    <h2>Test yourself</h2>
    {#key t.id}<PhysicsPractice topic={t.id} />{/key}

    <h2>All {notes.length} ideas, explained</h2>
    {#each notes as [name, text]}
      <article id={slug(name)}>
        <h3 class="text-lg font-semibold text-white">{name}</h3>
        <p class="text-slate-300 leading-relaxed mt-1">{text}</p>
      </article>
    {/each}

    <h2>Other topics</h2>
    <ul>{#each others as o}<li><a href="/physics/{o.id}">{o.title}</a></li>{/each}</ul>
    <a href="/physicsle" class="btn btn-primary">Play today's Physicsle →</a>
  </div>
</main>

<style>
  h2 { font-size: 1.4rem; margin: 2.2rem 0 0.8rem; }
  article { padding: 1rem 0; border-top: 1px solid var(--rule); }
  ul { display: flex; flex-wrap: wrap; gap: 0.4rem 1.2rem; margin: 0 0 1.6rem; padding: 0; list-style: none; }
  ul a { color: var(--accent); font-weight: 600; }
</style>
