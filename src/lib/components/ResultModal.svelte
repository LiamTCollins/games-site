<script>
  // Everything at the end of a game: the answer, how everyone did, your record.
  import '$lib/shared/panel.css'
  import { onMount, tick } from 'svelte'
  import Scene from './Scene.svelte'
  import GroupNote from './GroupNote.svelte'
  import { panelHTML, confettiHTML, animateCount } from '$lib/shared/panel.js'
  import { myRecord, syncResults, noteStanding, standing, textFor } from '$lib/utils/results.js'
  import { outcomeLine, sendText, sendCard, drawCard } from '$lib/shared/share.js'
  import { sceneSVG } from '$lib/shared/scenes.js'
  import sceneCss from '$lib/shared/scenes.css?raw'
  import { dateOfPuzzle } from '$lib/utils/play.js'

  export let won
  export let gameId
  export let play
  export let bucket        // see panel.js
  export let max = 6       // most guesses or clues possible
  export let unit = 'Guesses used'
  export let answer
  export let share         // { head, grid, score }
  export let onClose = () => {}

  let copied = false
  let drawing = false
  let root
  let html = ''
  let party = false

  const dayName = n => new Date(Date.UTC(2025, 0, n)).toLocaleDateString('en-US', { weekday: 'narrow', timeZone: 'UTC' })

  onMount(async () => {
    party = won
    root.closest('.sheet').querySelector('.close').focus({ preventScroll: true })
    const wait = syncResults(gameId, play, bucket)
    const draw = r => panelHTML({ game: gameId, max, bucket, unit, dayName, day: play.number, past: play.past, today: r?.today, all: r?.all, stats: play.past ? null : myRecord(gameId) })
    html = draw(null)
    const r = await wait
    noteStanding(gameId, r, bucket)
    if (r) { html = draw(r); await tick(); animateCount(root) }
  })

  $: rank = $standing[gameId]
  const text = () => textFor(gameId, play, share, rank?.pct)

  async function send() {
    if (await sendText(text()) === 'copied') {
      copied = true
      setTimeout(() => (copied = false), 2000)
    }
  }

  async function picture() {
    drawing = true
    try {
      const [name, number, big] = share.head.split(' ')
      const blob = await drawCard({
        svg: sceneSVG(gameId), css: sceneCss, won, name, date: dateOfPuzzle(play.number), headline: number, big, grid: share.grid,
        pct: rank?.pct, who: rank?.day ? (play.past ? 'of players that day' : 'of players today') : 'of all players so far',
        streak: play.past ? 0 : myRecord(gameId).streak, site: `daily-le.com/${gameId}`
      })
      await sendCard(blob, `${name.toLowerCase()}-${play.number}`, text())
    } finally { drawing = false }
  }
</script>

<svelte:window on:keydown={e => e.key === 'Escape' && onClose()} />

{#if party}{@html confettiHTML()}{/if}

<!-- svelte-ignore a11y-click-events-have-key-events a11y-no-static-element-interactions -->
<div class="overlay" on:click|self={onClose}>
  <div class="sheet" role="dialog" aria-modal="true" aria-label="Results">
    <button class="close" aria-label="Close" on:click={onClose}>×</button>
    <div class="art"><Scene id={gameId} p={1} state={won ? 'won' : 'lost'} /></div>
    <div class="body">
      <h2 class="title">{won ? (unit.startsWith('Milli') ? 'Right on time' : 'Solved') : play.past ? 'Not this time' : 'Not today'}</h2>
      <p class="answer"><slot>{answer}</slot></p>
      {#if play.vs != null}<p class="rp-vs">{outcomeLine(gameId, play.vs, share.score)}</p>{/if}
      <div class="rp" bind:this={root}>{@html html}</div>
      {#if !play.past}<GroupNote {gameId} {play} {bucket} />{/if}
      <div class="actions">
        <button class="btn go" on:click={send}>{copied ? 'Copied' : 'Challenge a friend'}</button>
        <button class="btn pic" on:click={picture} disabled={drawing}>Picture</button>
      </div>
    </div>
  </div>
</div>

<style>
  .overlay { position: fixed; inset: 0; z-index: 50; display: flex; align-items: center; justify-content: center; padding: 1rem; background: rgba(22, 48, 63, 0.55); }
  .sheet { position: relative; width: 100%; max-width: 25rem; max-height: calc(100dvh - 2rem); overflow-y: auto; background: var(--paper-raised); border-radius: 14px; box-shadow: 0 24px 60px rgba(22, 48, 63, 0.35); animation: rise 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.1); }
  .art :global(.scene) { border: 0; border-radius: 14px 14px 0 0; }
  .body { padding: 1rem 1.25rem 1.25rem; text-align: center; }
  .title { font-size: 1.7rem; color: var(--ink); margin: 0; }
  .answer { color: var(--ink-soft); font-weight: 600; margin: 0.1rem 0 1rem; }
  .close { position: sticky; float: right; top: 8px; margin: 8px 8px -40px 0; z-index: 2; width: 32px; height: 32px; border-radius: 50%; border: 0; background: rgba(255, 253, 249, 0.92); color: var(--ink); font-size: 1.3rem; line-height: 1; cursor: pointer; }
  .actions { display: flex; gap: 0.5rem; position: sticky; bottom: 0; margin: 1rem -1.25rem -1.25rem; padding: 0.75rem 1.25rem 1.1rem; background: linear-gradient(transparent, var(--paper-raised) 25%); }
  .pic { background: none; border: 1px solid var(--accent); color: var(--accent); padding: 0.8rem 1rem; border-radius: 8px; font-size: 1rem; }
  .go { flex: 1; background: var(--accent); color: var(--paper); padding: 0.8rem; border-radius: 8px; font-size: 1rem; }
  .go:hover { background: var(--accent-deep); }
  @keyframes rise { from { transform: translateY(24px); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .sheet { animation: none; } }
</style>
