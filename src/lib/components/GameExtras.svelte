<script>
  // Below-the-game content: what the game is, yesterday's answer explained,
  // and links to the guide and the archive. Rendered on the server so it is
  // part of the page's real content, not just the interactive puzzle.
  import { guides } from '$lib/data/guides.js'
  import { archiveGames, yesterdayPuzzle } from '$lib/data/archive.js'

  export let id

  const guide = guides[id]
  const hasArchive = Boolean(archiveGames[id])
  const yesterday = hasArchive ? yesterdayPuzzle(id) : null
  const intro = guide ? guide.sections.slice(0, 2) : []
</script>

<section class="extras max-w-lg mx-auto mt-14">
  {#if yesterday}
    <div class="card extras-card">
      <p class="extras-label">Yesterday's {archiveGames[id].name} · #{yesterday.number}</p>
      <h2 class="extras-title">{yesterday.title}</h2>
      {#if yesterday.subtitle}<p class="extras-sub">{yesterday.subtitle}</p>{/if}
      {#if yesterday.snippet}<p class="extras-snippet">"{yesterday.snippet}"</p>{/if}
      {#if yesterday.details.length}
        <ul class="extras-list">
          {#each yesterday.details as d}<li>{d}</li>{/each}
        </ul>
      {/if}
      <a class="extras-link" href="/archive/{id}">See the last 30 {archiveGames[id].name} puzzles →</a>
    </div>
  {/if}

  {#if guide}
    <div class="extras-about">
      {#each intro as s}
        <h2 class="extras-h">{s.h}</h2>
        <p class="extras-p">{s.p}</p>
      {/each}
      <p class="extras-p">
        <a class="extras-link" href="/how-to-play/{id}">Read the full {guide.name} guide and strategy tips →</a>
      </p>
    </div>
  {/if}
</section>

<style>
  .extras { padding-top: 2rem; border-top: 1px solid var(--rule); }
  .extras-card { padding: 1.25rem 1.4rem; margin-bottom: 2rem; }
  .extras-label {
    font-size: 0.72rem; font-weight: 600; letter-spacing: 0.14em;
    text-transform: uppercase; color: var(--muted); margin-bottom: 0.4rem;
  }
  .extras-title { font-size: 1.35rem; color: var(--ink); margin: 0; }
  .extras-sub { color: var(--ink-soft); margin-top: 0.2rem; font-size: 0.95rem; }
  .extras-snippet { font-style: italic; color: var(--ink-soft); margin-top: 0.6rem; }
  .extras-list { margin: 0.8rem 0 0; padding-left: 1.1rem; list-style: disc; color: var(--ink-soft); font-size: 0.92rem; line-height: 1.55; }
  .extras-list li { margin-bottom: 0.35rem; }
  .extras-link { display: inline-block; margin-top: 0.9rem; color: var(--accent); font-weight: 600; font-size: 0.9rem; text-decoration: none; }
  .extras-link:hover { text-decoration: underline; }
  .extras-h { font-size: 1.15rem; color: var(--ink); margin: 1.4rem 0 0.4rem; }
  .extras-p { color: var(--ink-soft); line-height: 1.65; font-size: 0.95rem; }
</style>
