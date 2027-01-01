<script>
  // Unlimited Physicsle by topic. The puzzles load when you press start, and those that are
  // coming up in the daily game are left out, so that practice does not spoil them.
  import { onMount, tick } from 'svelte'
  import { topics, topicById } from '$lib/data/physics-topics.js'
  import { getDailyNumber, indexForDay } from '$lib/utils/daily.js'
  import { isMatch } from '$lib/utils/match.js'
  import AutocompleteInput from './AutocompleteInput.svelte'

  export let topic = null   // a topic id, or null to let the player choose

  const KEY = 'dailyle_physics_practice'
  const DAYS_AHEAD = 45
  const COLOR = '#285b7a'
  let chosen = topic ?? 'all'
  let data = null           // { pool, names, notes, topicOf }
  let puzzle = null
  let guesses = []
  let shown = 1
  let over = false
  let won = false
  let loading = false
  let failed = false
  let solved = {}           // answer -> fewest clues needed
  let tally = { played: 0, won: 0 }
  let recent = []
  let card

  onMount(() => {
    try { solved = JSON.parse(localStorage.getItem(KEY)) ?? {} } catch {}
    const asked = new URLSearchParams(location.search).get('topic')
    if (!topic && topicById[asked]) chosen = asked
  })

  async function load() {
    const [{ phenomena }, { physicsGroups, physicsNotes }] = await Promise.all([import('$lib/data/physicsle.js'), import('$lib/data/physics-notes.js')])
    const today = getDailyNumber() - 1, soon = new Set()
    for (let d = today; d <= today + DAYS_AHEAD; d++) soon.add(indexForDay(d, phenomena.length, 'physicsle'))
    const topicOf = {}
    for (const g of physicsGroups) for (const name in g.notes) topicOf[name] = g.id
    data = { pool: phenomena.filter((_, i) => !soon.has(i)), names: [...new Set(phenomena.map(p => p.answer))].sort(), notes: physicsNotes, topicOf }
  }

  async function next() {
    loading = true
    failed = false
    try { if (!data) await load() } catch { failed = true; loading = false; return }
    const pool = data.pool.filter(p => chosen === 'all' || data.topicOf[p.answer] === chosen)
    const fresh = pool.filter(p => !solved[p.answer] && !recent.includes(p))
    const rest = pool.filter(p => !recent.slice(-Math.min(5, pool.length - 1)).includes(p))
    const from = fresh.length ? fresh : rest.length ? rest : pool
    puzzle = from[Math.floor(Math.random() * from.length)]
    recent = [...recent, puzzle].slice(-40)
    guesses = []
    shown = 1
    over = won = false
    loading = false
    await tick()
    if (card && card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: 'start' })
  }

  function pick(id) {
    chosen = id
    tally = { played: 0, won: 0 }
    if (puzzle) next()
  }

  function finish(good) {
    over = true
    won = good
    tally = { played: tally.played + 1, won: tally.won + (good ? 1 : 0) }
    if (!good) return
    solved = { ...solved, [puzzle.answer]: Math.min(solved[puzzle.answer] ?? 9, shown) }
    try { localStorage.setItem(KEY, JSON.stringify(solved)) } catch {}
  }

  function guess(name) {
    if (over) return
    guesses = [...guesses, name]
    if (isMatch(name, puzzle.answer)) finish(true)
    else if (shown < puzzle.clues.length) shown++
    else finish(false)
  }

  $: names = data ? [...new Set(data.pool.filter(p => chosen === 'all' || data.topicOf[p.answer] === chosen).map(p => p.answer))] : []
  $: done = names.filter(n => solved[n]).length
</script>

<section class="card practice" bind:this={card} aria-label="Physics practice">
  {#if !topic}
    <div class="chips" role="group" aria-label="Topic">
      <button aria-pressed={chosen === 'all'} on:click={() => pick('all')}>All topics</button>
      {#each topics as t}<button aria-pressed={chosen === t.id} on:click={() => pick(t.id)}>{t.short}</button>{/each}
    </div>
  {/if}

  {#if !puzzle}
    <p class="lead">Name the idea from as few clues as you can. Play as many as you like. It does not affect your streak.</p>
    <button class="btn go" on:click={next} disabled={loading}>{loading ? 'Loading…' : 'Start practicing'}</button>
    {#if failed}<p class="lead" role="alert">The puzzles could not be loaded. Check your connection and try again.</p>{/if}
  {:else}
    <p class="score">{chosen === 'all' ? 'All topics' : topicById[chosen].title}: {done} of {names.length} solved{#if tally.played}{' · '}this session {tally.won} of {tally.played}{/if}</p>
    <ol>
      {#each puzzle.clues.slice(0, over ? undefined : shown) as clue, i}<li><span>#{i + 1}</span>{clue}</li>{/each}
    </ol>
    {#each guesses as g, i}
      <p class="guess" class:right={won && i === guesses.length - 1}>{won && i === guesses.length - 1 ? '✓' : '✗'} {g}</p>
    {/each}
    {#if !over}
      {#key puzzle}<AutocompleteInput options={data.names} placeholder="Name the phenomenon..." color={COLOR} onSubmit={guess} />{/key}
      <p class="small">Clue {shown} of {puzzle.clues.length}. A wrong guess shows the next one. <button class="link" on:click={() => finish(false)}>Show the answer</button></p>
    {:else}
      <div class="answer" role="status">
        <h3>{puzzle.answer}</h3>
        <p class="small">{won ? `Solved with ${shown} ${shown === 1 ? 'clue' : 'clues'}.` : 'Not this time.'}</p>
        <p>{data.notes[puzzle.answer]}</p>
      </div>
      <button class="btn go" on:click={next}>Next puzzle</button>
    {/if}
  {/if}
</section>

<style>
  .practice { padding: 1.1rem; scroll-margin-top: 1rem; }
  .chips { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1rem; }
  .chips button { border: 1px solid var(--rule); background: none; border-radius: 99px; padding: 0.4rem 0.8rem; font-size: 0.86rem; font-weight: 600; color: var(--ink-soft); cursor: pointer; }
  .chips [aria-pressed='true'] { background: var(--accent); border-color: var(--accent); color: var(--paper); }
  .lead { color: var(--ink-soft); font-size: 0.95rem; margin-bottom: 0.9rem; }
  .go { width: 100%; background: var(--accent); color: var(--paper); padding: 0.8rem; margin-top: 0.2rem; }
  .score { font-size: 0.82rem; font-weight: 600; color: var(--muted); margin-bottom: 0.8rem; }
  ol { list-style: none; padding: 0; margin: 0 0 1rem; display: grid; gap: 0.5rem; }
  li { display: flex; gap: 0.7rem; padding: 0.65rem 0.8rem; border: 1px solid var(--rule); border-left: 3px solid var(--accent); border-radius: 6px; font-size: 0.92rem; line-height: 1.5; }
  li span { color: var(--accent); font-weight: 700; font-size: 0.8rem; padding-top: 0.1rem; }
  .guess { font-size: 0.9rem; color: #9c3b28; margin-bottom: 0.35rem; }
  .guess.right { color: #2f6b46; font-weight: 600; }
  .small { font-size: 0.82rem; color: var(--ink-soft); margin: 0.6rem 0 0; }
  .link { background: none; border: 0; padding: 0; color: var(--accent); font-weight: 600; font-size: inherit; cursor: pointer; }
  .answer { margin: 0.8rem 0 1rem; line-height: 1.6; font-size: 0.95rem; color: var(--ink-soft); }
  .answer h3 { font-size: 1.3rem; color: var(--ink); }
  .answer p:last-child { margin-top: 0.6rem; }
</style>
