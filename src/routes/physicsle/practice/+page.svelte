<script>
  import Seo from '$lib/components/Seo.svelte'
  import Scene from '$lib/components/Scene.svelte'
  import PhysicsPractice from '$lib/components/PhysicsPractice.svelte'
  import { topics } from '$lib/data/physics-topics.js'
</script>

<Seo path="/physicsle/practice" title="Physics Practice Game: Unlimited Puzzles by Topic | Physicsle" description="Play as many physics puzzles as you like. Pick motion, waves, electricity, quantum, space, or another topic and name each idea from its clues." image="physicsle" crumbs={[['Physicsle', '/physicsle'], ['Practice', '/physicsle/practice']]} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-lg mx-auto">
    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <a href="/physicsle" class="back-btn">Today's Physicsle</a>
    </div>
    <div class="mb-5"><Scene id="physicsle" p={1} state="" /></div>
    <h1 class="text-2xl font-bold text-white text-center mb-1">Physicsle Practice</h1>
    <p class="text-sm text-slate-400 text-center mb-6">Unlimited physics puzzles, by topic.</p>

    <PhysicsPractice />

    <h2>Read up on a topic</h2>
    <p>Each topic has its own page with a short, plain explanation of everything that can come up.</p>
    <ul>
      {#each topics as t}<li><a href="/physics/{t.id}">{t.title}</a></li>{/each}
    </ul>
    <p>Puzzles that are coming up in the daily game soon are left out of practice, so nothing here will spoil them. They join once they have been played.</p>
  </div>
</main>

<style>
  h2 { font-size: 1.25rem; margin: 2.2rem 0 0.5rem; }
  p { color: var(--ink-soft); }
  ul { display: flex; flex-wrap: wrap; gap: 0.4rem 1.2rem; margin: 0.8rem 0; padding: 0; list-style: none; }
  a:not(.back-btn) { color: var(--accent); font-weight: 600; }
</style>
