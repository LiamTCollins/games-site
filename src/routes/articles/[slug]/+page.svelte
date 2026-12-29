<script>
  import Seo from '$lib/components/Seo.svelte'
  export let data
  $: a = data.article
  $: published = new Date(a.published + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
</script>

<Seo path="/articles/{data.slug}" title="{a.title} | daily-le.com" description={a.description} type="article" image={a.game.route.slice(1)}
  crumbs={[['Articles', '/articles'], [a.title, `/articles/${data.slug}`]]}
  ld={{ '@type': 'Article', headline: a.title, description: a.description, datePublished: a.published, image: `https://daily-le.com/og/${a.game.route.slice(1)}.png`, mainEntityOfPage: `https://daily-le.com/articles/${data.slug}`, author: { '@type': 'Organization', name: 'daily-le' }, publisher: { '@type': 'Organization', name: 'daily-le', url: 'https://daily-le.com/' } }} />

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
            {#if section.table}
              <div class="table-wrap">
                <table>
                  <thead><tr>{#each section.table.head as h}<th scope="col">{h}</th>{/each}</tr></thead>
                  <tbody>
                    {#each section.table.rows as row}
                      <tr>{#each row as cell}<td>{cell}</td>{/each}</tr>
                    {/each}
                  </tbody>
                </table>
              </div>
            {/if}
          </section>
        {/each}
      </div>
    </article>

    <div class="mt-10">
      <a href={a.game.route} class="btn text-white inline-block" style="background:{a.game.color}">
        Play {a.game.name} →
      </a>
    </div>

    <nav class="mt-10" aria-label="More articles">
      <h2 class="text-xl font-semibold text-white mb-3">More articles</h2>
      <ul class="space-y-2">
        {#each data.more as m}
          <li><a href={`/articles/${m.slug}`} class="underline text-slate-300">{m.title}</a></li>
        {/each}
      </ul>
    </nav>
  </div>
</main>

<style>
  .table-wrap { overflow-x: auto; margin-top: 1rem; }
  table { width: 100%; border-collapse: collapse; font-size: 0.92rem; color: var(--ink-soft); }
  th { text-align: left; font-weight: 600; color: var(--ink); padding: 0.5rem 0.75rem 0.5rem 0; border-bottom: 2px solid var(--rule); }
  td { padding: 0.5rem 0.75rem 0.5rem 0; border-bottom: 1px solid var(--rule); vertical-align: top; line-height: 1.45; }
</style>
