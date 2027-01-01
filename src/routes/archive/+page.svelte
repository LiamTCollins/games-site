<script>
  import Seo from '$lib/components/Seo.svelte'
  import { archiveGames, yesterdayPuzzle } from '$lib/data/archive.js'

  const rows = Object.entries(archiveGames).map(([id, g]) => ({ id, ...g, y: yesterdayPuzzle(id) })).filter(r => r.y)
</script>

<Seo path="/archive" title="Puzzle Archive: Yesterday's Answers for Every Game | daily-le.com" description="Yesterday's answers for More or Less, Whodunit, Sportle, Physicsle, Datele, Languagle, Statele, Elemently, Capitdle, and Distantle, plus a 30-day archive for each game." crumbs={[['Archive', '/archive']]} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-2xl mx-auto">
    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
    </div>

    <h1 class="text-3xl font-bold text-white mb-2">Puzzle Archive</h1>
    <p class="text-slate-400 mb-8">
      Yesterday's answer for every daily-le game, with the last 30 days of each to look up or play.
      The timing games, Reactionle and Blindtap, have no answers to look up, so they are not listed.
    </p>

    <div class="space-y-3">
      {#each rows as r}
        <a href="/archive/{r.id}" class="card card-hover block p-4 no-underline">
          <p class="text-xs uppercase tracking-wider text-slate-500">{r.name} · yesterday</p>
          <p class="text-lg font-semibold text-white">{r.y?.title ?? ''}</p>
          {#if r.y?.subtitle}<p class="text-sm text-slate-400">{r.y.subtitle}</p>{/if}
        </a>
      {/each}
    </div>
  </div>
</main>
