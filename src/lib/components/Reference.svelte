<script>
  import Seo from '$lib/components/Seo.svelte'
  // A reference page: groups of short entries with a topic menu on top.
  export let groups
  export let title
  export let path
  export let metaTitle
  export let description
  export let game   // { name, route }

  const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-')
</script>

<Seo {path} title="{metaTitle} | daily-le.com" {description} image={game.route.slice(1)} crumbs={[['Articles', '/articles'], [title, path]]} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-2xl mx-auto">
    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <a href="/articles" class="text-xs text-slate-500 hover:text-slate-300">All articles</a>
    </div>

    <h1 class="text-3xl font-bold text-white mb-2">{title}</h1>
    <p class="text-slate-400 leading-relaxed mb-6"><slot /></p>

    <nav aria-label="Topics" class="topics">
      {#each groups as g}<a href="#{g.id}">{g.title}</a>{/each}
    </nav>

    {#each groups as g}
      <section id={g.id} class="mt-10">
        <h2 class="text-2xl font-semibold text-white mb-4">{g.title}</h2>
        {#each Object.entries(g.notes) as [name, text]}
          <article id={slug(name)} class="entry">
            <h3 class="text-lg font-semibold text-white">{name}</h3>
            <p class="text-slate-300 leading-relaxed mt-1">{text}</p>
          </article>
        {/each}
      </section>
    {/each}

    <div class="mt-10">
      <a href={game.route} class="btn btn-primary">Play today's {game.name} →</a>
    </div>
  </div>
</main>

<style>
  .topics { display: flex; flex-wrap: wrap; gap: 0.5rem 1.1rem; padding: 0.9rem 0; border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule); font-size: 0.92rem; }
  .topics a { color: var(--accent); font-weight: 600; }
  .entry { padding: 1rem 0; border-top: 1px solid var(--rule); }
</style>
