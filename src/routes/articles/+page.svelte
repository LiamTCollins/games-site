<script>
  import { REFERENCES } from '$lib/data/references.js'
  import { articleList } from '$lib/data/articles.js'
</script>

<svelte:head>
  <title>Articles: The Stories Behind the Puzzles | daily-le.com</title>
  <meta name="description" content="Longer reads connected to the daily games on daily-le.com: the history, science, and geography behind the puzzles." />
  <link rel="canonical" href="https://daily-le.com/articles" />
</svelte:head>

<main class="min-h-screen py-10 px-4">
  <div class="max-w-2xl mx-auto">
    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
    </div>

    <h1 class="text-3xl font-bold text-white mb-2">Articles</h1>
    <p class="text-slate-400 mb-8">Longer reads about the history, science, and geography behind the daily games.</p>

    <div class="space-y-3 mb-3">
      {#each Object.values(REFERENCES) as r}
        <a href={r.href} class="card card-hover block p-4 no-underline">
          <p class="text-xs uppercase tracking-wider text-slate-500 mb-1">Reference</p>
          <h2 class="font-semibold text-white">{r.title}</h2>
          <p class="text-sm text-slate-400 mt-1">{r.description}</p>
        </a>
      {/each}
    </div>

    <div class="space-y-3">
      {#each articleList as a}
        <a href={`/articles/${a.slug}`} class="card card-hover block p-4 no-underline">
          <p class="text-xs uppercase tracking-wider text-slate-500 mb-1">{a.game.name}</p>
          <h2 class="font-semibold text-white">{a.title}</h2>
          <p class="text-sm text-slate-400 mt-1">{a.description}</p>
        </a>
      {/each}
    </div>
  </div>
</main>
