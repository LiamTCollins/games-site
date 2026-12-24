<script>
  import Seo from '$lib/components/Seo.svelte'
  import { onMount } from 'svelte'
  import { loadGameState, isFinished } from '$lib/utils/storage.js'
  import { storeId } from '$lib/utils/play.js'

  export let data

  // Which past puzzles are finished in this browser: number -> won
  let done = {}
  onMount(() => {
    const d = {}
    for (const p of data.puzzles) {
      const s = loadGameState(storeId(data.id, p.number))
      if (isFinished(s, 'past')) d[p.number] = s.won
    }
    done = d
  })
  $: g = data.game
</script>

<Seo path="/archive/{data.id}" title="{g.name} Archive: Past Answers and Clues | daily-le.com" description="Every {g.name} answer from the last 30 days, with the full set of clues for each {g.noun}. Catch up on puzzles you missed." image={data.id}
  crumbs={[['Archive', '/archive'], [g.name, `/archive/${data.id}`]]} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-2xl mx-auto">
    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <a href="/archive" class="text-xs text-slate-500 hover:text-slate-300">All archives</a>
    </div>

    <h1 class="text-3xl font-bold text-white mb-2">{g.name} Archive</h1>
    <p class="text-slate-400 mb-2">{data.tagline}</p>
    <p class="text-slate-400 mb-8">
      Missed a day? Pick any of the last 30 puzzles and play it now. The answers are further down the page.
    </p>

    <h2 class="text-xl font-semibold text-white mb-3">Play a past puzzle</h2>
    <div class="days">
      {#each data.puzzles as p}
        <a href="{g.route}?puzzle={p.number}" class="card card-hover day">
          <span>{p.date.replace(/, \d+$/, '')}</span>
          <span class="mark">{#if p.number in done}{done[p.number] ? 'Solved' : 'Missed'}{:else}#{p.number}{/if}</span>
        </a>
      {/each}
    </div>

    <h2 class="text-xl font-semibold text-white mt-10 mb-2">Answers and clues</h2>
    <p class="text-slate-400 mb-6">
      Spoilers from here on. Every {g.name} answer from the last 30 days, newest first, with
      the clues that led to it. Today's puzzle is never listed, so
      <a href={g.route} class="underline">play today's {g.name}</a> first.
    </p>

    <ol class="space-y-4">
      {#each data.puzzles as p}
        <li class="card p-5" style="overflow-wrap:anywhere">
          <p class="text-xs uppercase tracking-wider text-slate-500 mb-1">#{p.number} · {p.date}</p>
          <h3 class="text-xl font-semibold text-white">{p.title}</h3>
          {#if p.subtitle}<p class="text-slate-400 text-sm mt-0.5">{p.subtitle}</p>{/if}
          {#if p.snippet}<p class="text-slate-400 italic text-sm mt-2">"{p.snippet}"</p>{/if}
          {#if p.explain}<p class="text-slate-300 leading-relaxed mt-3">{p.explain}</p>{/if}
          {#if p.details.length}
            <ul class="list-disc pl-5 mt-3 space-y-1 text-slate-300 text-sm leading-relaxed">
              {#each p.details as d}<li>{d}</li>{/each}
            </ul>
          {/if}
        </li>
      {/each}
    </ol>

    <div class="mt-10">
      <a href={g.route} class="btn btn-primary">Play today's {g.name} →</a>
    </div>
  </div>
</main>

<style>
  .days { display: grid; grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr)); gap: 0.5rem; }
  .day { display: flex; flex-direction: column; padding: 0.6rem 0.8rem; text-decoration: none; color: var(--ink); font-weight: 600; font-size: 0.92rem; }
  .mark { font-weight: 400; font-size: 0.8rem; color: var(--muted); }
</style>
