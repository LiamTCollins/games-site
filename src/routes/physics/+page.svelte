<script>
  import { physicsGroups, physicsNotes, physicsSlug } from '$lib/data/physics-notes.js'
  const total = Object.keys(physicsNotes).length
</script>

<svelte:head>
  <title>Physics in Plain Language: {total} Phenomena Explained | daily-le.com</title>
  <meta name="description" content="Short, plain explanations of {total} physics phenomena, from friction and rainbows to dark energy. A reference for Physicsle players and anyone curious." />
  <link rel="canonical" href="https://daily-le.com/physics" />
</svelte:head>

<main class="min-h-screen py-10 px-4">
  <div class="max-w-2xl mx-auto">
    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <a href="/articles" class="text-xs text-slate-500 hover:text-slate-300">All articles</a>
    </div>

    <h1 class="text-3xl font-bold text-white mb-2">Physics in Plain Language</h1>
    <p class="text-slate-400 leading-relaxed mb-6">
      These are the {total} answers that can come up in <a href="/physicsle" class="underline">Physicsle</a>, each
      explained in one paragraph with no equations to work through. Reading them will not spoil today's puzzle,
      since any of them could be next. A few appear under two names because the game accepts both.
    </p>

    <nav aria-label="Topics" class="topics">
      {#each physicsGroups as g}<a href="#{g.id}">{g.title}</a>{/each}
    </nav>

    {#each physicsGroups as g}
      <section id={g.id} class="mt-10">
        <h2 class="text-2xl font-semibold text-white mb-4">{g.title}</h2>
        {#each Object.entries(g.notes) as [name, text]}
          <article id={physicsSlug(name)} class="entry">
            <h3 class="text-lg font-semibold text-white">{name}</h3>
            <p class="text-slate-300 leading-relaxed mt-1">{text}</p>
          </article>
        {/each}
      </section>
    {/each}

    <div class="mt-10">
      <a href="/physicsle" class="btn btn-primary">Play today's Physicsle →</a>
    </div>
  </div>
</main>

<style>
  .topics { display: flex; flex-wrap: wrap; gap: 0.5rem 1.1rem; padding: 0.9rem 0; border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule); font-size: 0.92rem; }
  .topics a { color: var(--accent); font-weight: 600; }
  .entry { padding: 1rem 0; border-top: 1px solid var(--rule); }
</style>
