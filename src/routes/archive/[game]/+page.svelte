<script>
  export let data
  $: g = data.game
</script>

<svelte:head>
  <title>{g.name} Archive: Past Answers and Clues | daily-le.com</title>
  <meta name="description" content="Every {g.name} answer from the last 30 days, with the full set of clues for each {g.noun}. Catch up on puzzles you missed." />
  <link rel="canonical" href="https://daily-le.com/archive/{data.id}" />
</svelte:head>

<main class="min-h-screen py-10 px-4">
  <div class="max-w-2xl mx-auto">
    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <a href="/archive" class="text-xs text-slate-500 hover:text-slate-300">All archives</a>
    </div>

    <h1 class="text-3xl font-bold text-white mb-2">{g.name} Archive</h1>
    <p class="text-slate-400 mb-2">{data.tagline}</p>
    <p class="text-slate-400 mb-8">
      Missed a day? Here is every {g.name} answer from the last 30 days, newest first, with
      the clues that led to it. Today's puzzle is never listed here, so
      <a href={g.route} class="underline">play today's {g.name}</a> first.
    </p>

    <ol class="space-y-4">
      {#each data.puzzles as p}
        <li class="card p-5">
          <p class="text-xs uppercase tracking-wider text-slate-500 mb-1">#{p.number} · {p.date}</p>
          <h2 class="text-xl font-semibold text-white">{p.title}</h2>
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
