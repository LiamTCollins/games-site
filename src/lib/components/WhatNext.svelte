<script>
  // Shown once a game is finished: time to the next puzzle, another game to
  // play today, and past puzzles.
  import { onMount } from 'svelte'
  import { games } from '$lib/data/games.js'
  import { getDailyNumber, getTodayKey, FIRST_PUZZLE } from '$lib/utils/daily.js'
  import { storeId } from '$lib/utils/play.js'
  import { loadGameState, isFinished } from '$lib/utils/storage.js'

  export let gameId
  export let past = false

  const route = `/${gameId}`
  const today = getDailyNumber()
  const first = FIRST_PUZZLE[gameId] ?? 1
  const hasPast = gameId !== 'reaction' && gameId !== 'blindtap' && today - first > 2

  let left = ''
  let next = null

  function tick() {
    const now = new Date()
    const min = Math.ceil((Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1) - now) / 60000)
    left = min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`
  }

  onMount(() => {
    tick()
    const i = games.findIndex(g => g.id === gameId)
    next = [...games.slice(i + 1), ...games.slice(0, i)]
      .find(g => !isFinished(loadGameState(g.id), getTodayKey())) ?? null
    const t = setInterval(tick, 20000)
    return () => clearInterval(t)
  })

  // A past puzzle that has not been finished in this browser. Skips yesterday,
  // because its answer is shown under the game.
  function randomPast() {
    let n = first
    for (let i = 0; i < 40; i++) {
      n = first + Math.floor(Math.random() * (today - first - 1))
      if (!isFinished(loadGameState(storeId(gameId, n)), 'past')) break
    }
    location.href = `${route}?puzzle=${n}`
  }
</script>

<div class="next">
  {#if past}
    <p><a href={route} data-sveltekit-reload>Play today's puzzle</a></p>
  {:else}
    <p>Next puzzle in {left}</p>
  {/if}
  <div class="next-links">
    {#if next}<a class="btn btn-ghost" href={next.route}>Play {next.name} →</a>{/if}
    {#if hasPast}<button class="btn btn-ghost" on:click={randomPast}>Random past puzzle</button>{/if}
  </div>
</div>

<style>
  .next { text-align: center; margin-top: 1rem; font-size: 0.88rem; color: var(--ink-soft); }
  .next a:not(.btn) { color: var(--accent); font-weight: 600; }
  .next-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.6rem; margin-top: 0.6rem; }
  .next-links .btn { font-size: 0.85rem; padding: 0.5rem 0.9rem; }
</style>
