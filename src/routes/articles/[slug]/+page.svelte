<script>
  export let data
  $: a = data.article
  $: published = new Date(a.published + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
</script>

<svelte:head>
  <title>{a.title} | daily-le.com</title>
  <meta name="description" content={a.description} />
  <link rel="canonical" href={`https://daily-le.com/articles/${data.slug}`} />
</svelte:head>

<main class="min-h-screen py-10 px-4">
  <div class="max-w-2xl mx-auto">
    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <a href="/articles" class="text-xs text-slate-500 hover:text-slate-300">All articles</a>
    </div>

    <article>
      <p class="text-xs uppercase tracking-wider mb-2" style="color:{a.game.color}">{a.game.name}</p>
      <h1 class="text-3xl font-bold text-white mb-2">{a.title}</h1>
      <p class="text-xs text-slate-500 mb-6">Published {published}</p>
      <p class="text-slate-300 leading-relaxed mb-8">{a.intro}</p>

      <div class="space-y-8">
        {#each a.sections as section}
          <section>
            <h2 class="text-xl font-semibold text-white mb-3">{section.h}</h2>
            <div class="space-y-4">
              {#each section.p as para}
                <p class="text-slate-300 leading-relaxed">{para}</p>
              {/each}
            </div>
          </section>
        {/each}
      </div>
    </article>

    <div class="mt-10">
      <a href={a.game.route} class="btn text-white inline-block" style="background:{a.game.color}">
        Play {a.game.name} →
      </a>
    </div>
  </div>
</main>
