<script>
  import '$lib/shared/panel.css'
  // Notices above a game: a friend's challenge, and that this is a past puzzle.
  import { dateOfPuzzle } from '$lib/utils/play.js'
  import { challengeLine } from '$lib/shared/share.js'
  export let gameId
  export let play
  export let route
</script>

{#if play.vs != null}
  <p class="rp-vs">{challengeLine(gameId, play.vs)}</p>
{/if}
{#if play.past}
  <p class="past">
    Past puzzle from {dateOfPuzzle(play.number)}. It does not count toward your streak.
    <a href={route} data-sveltekit-reload>Play today's instead</a>
  </p>
{/if}

<style>
  .past { font-size: 0.85rem; color: var(--ink-soft); text-align: center; padding: 0.6rem 0.8rem; margin-bottom: 1.25rem; border: 1px solid var(--rule); border-radius: 4px; }
  .past a { color: var(--accent); font-weight: 600; white-space: nowrap; }
</style>
