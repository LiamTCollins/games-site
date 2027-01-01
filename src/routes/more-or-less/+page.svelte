<script>
  import { tick } from 'svelte'
  import Seo from '$lib/components/Seo.svelte'
  import GameExtras from '$lib/components/GameExtras.svelte'
  import { indexForDay } from '$lib/utils/daily.js'
  import { getPlay } from '$lib/utils/play.js'
  import { loadGameState, saveGameState, loadStreak, updateStreak } from '$lib/utils/storage.js'
  import { days, SOURCES } from '$lib/data/more-or-less.js'
  import { countBucket } from '$lib/shared/share.js'
  import PlayInfo from '$lib/components/PlayInfo.svelte'
  import Scene from '$lib/components/Scene.svelte'
  import ResultModal from '$lib/components/ResultModal.svelte'
  import ResultBar from '$lib/components/ResultBar.svelte'

  const GAME_ID = 'more-or-less'
  const TO_WIN = 6
  const play = getPlay(GAME_ID)
  const questions = days[indexForDay(play.day, days.length, GAME_ID)].map(([q, answer, fact, source]) => ({ q, answer, fact, source: SOURCES[source] }))
  const COUNT = questions.length

  let picks = []         // 'more' or 'less' for each question answered
  let showing = false    // the last answer is on show, waiting for Next
  let showModal = false
  let streak = loadStreak(GAME_ID)
  let nextButton, firstChoice

  const saved = loadGameState(play.store)
  if (saved?.date === play.key) {
    picks = saved.picks
    showing = picks.length > 0 && picks.length < COUNT
  }

  $: over = picks.length === COUNT && !showing
  $: marks = questions.map((q, i) => i < picks.length ? (picks[i] === q.answer ? 'right' : 'wrong') : '')
  $: score = marks.filter(m => m === 'right').length
  $: at = showing ? picks.length - 1 : picks.length
  $: now = questions[at]
  $: won = score >= TO_WIN
  // The scale tips toward whichever side is ahead: right answers or wrong ones.
  $: tilt = 0.5 + Math.max(-0.5, Math.min(0.5, (2 * score - picks.length) / 10))

  const say = a => (a === 'more' ? 'More' : 'Less')
  const praise = n => n === 10 ? 'A perfect ten' : n >= 8 ? 'Sharp' : n >= 6 ? 'Well judged' : n >= 4 ? 'Close to a coin toss' : 'The world is strange'

  async function choose(a) {
    if (showing || over) return
    picks = [...picks, a]
    showing = true
    const done = picks.length === COUNT
    const right = picks.filter((p, i) => p === questions[i].answer).length
    saveGameState(play.store, { date: play.key, picks, won: right >= TO_WIN, done })
    if (done) streak = updateStreak(GAME_ID, right >= TO_WIN, play)
    await tick()
    nextButton?.focus({ preventScroll: true })
  }

  async function next() {
    showing = false
    if (picks.length === COUNT) { showModal = true; return }
    await tick()
    firstChoice?.focus({ preventScroll: true })
  }

  const getShare = () => ({
    head: `More or Less #${play.number} ${score}/${COUNT}`,
    grid: marks.map(m => (m === 'right' ? '🟩' : '🟥')).join(''),
    score: countBucket(score)
  })
</script>

<Seo path="/more-or-less" title="More or Less: a Daily Trivia Game of Strange Comparisons" description="Does a cloud weigh more or less than a 747? More or Less is a free daily trivia game. Ten strange comparisons, two buttons, and the real figures after each one." image="more-or-less" crumbs={[['More or Less', '/more-or-less']]}
  ld={{ '@type': 'VideoGame', name: 'More or Less', url: 'https://daily-le.com/more-or-less', genre: 'Trivia', gamePlatform: 'Web browser', playMode: 'SinglePlayer', inLanguage: 'en', isAccessibleForFree: true, image: 'https://daily-le.com/og/more-or-less.png' }} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-lg mx-auto">
    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <div class="flex items-center gap-3">
        {#if streak.current > 0 && !play.past}<span class="text-xs text-accent">Streak: {streak.current}</span>{/if}
        <span class="text-xs text-slate-500">Day #{play.number}</span>
      </div>
    </div>

    <PlayInfo {play} gameId={GAME_ID} route="/more-or-less" />
    <div class="mb-5"><Scene id={GAME_ID} p={tilt} state={over ? (won ? 'won' : 'lost') : ''} /></div>

    <div class="text-center mb-5">
      <h1 class="text-2xl font-bold text-white mb-1">More or Less</h1>
      <p class="text-sm text-slate-400">Ten strange comparisons. Go with your gut.</p>
    </div>

    <div class="marks" role="img" aria-label="{score} right out of {picks.length} answered">
      {#each marks as m, i}<i class={m} class:now={!over && i === at}></i>{/each}
    </div>

    {#if !over}
      <div class="card ask">
        <p class="count">{at + 1} of {COUNT}</p>
        <h2 class="q">{now.q}</h2>

        <div class="choices">
          {#each ['more', 'less'] as a}
            {#if a === 'more'}
              <button bind:this={firstChoice} class="choice" class:right={showing && now.answer === a} class:wrong={showing && picks[at] === a && now.answer !== a} disabled={showing} on:click={() => choose(a)}><span aria-hidden="true">▲</span> More</button>
            {:else}
              <button class="choice" class:right={showing && now.answer === a} class:wrong={showing && picks[at] === a && now.answer !== a} disabled={showing} on:click={() => choose(a)}><span aria-hidden="true">▼</span> Less</button>
            {/if}
          {/each}
        </div>

        <div class="reveal" aria-live="polite">
          {#if showing}
            <p class="verdict {marks[at]}">{marks[at] === 'right' ? 'Right!' : 'Not quite.'} {say(now.answer)}.</p>
            <p class="fact">{now.fact}</p>
            <p class="src">Source: <a href={now.source[1]} target="_blank" rel="noopener">{now.source[0]}</a></p>
          {/if}
        </div>
        <button bind:this={nextButton} class="btn next" class:off={!showing} disabled={!showing} on:click={next}>{picks.length === COUNT ? 'See how you did' : 'Next'} →</button>
      </div>
    {:else}
      <ResultBar gameId={GAME_ID} past={play.past} {won} title="{score} out of {COUNT}" share={getShare()} {play} onShowModal={() => showModal = true} />

      <h2 class="again">The ten answers</h2>
      <ol class="list">
        {#each questions as q, i}
          <li class="card {marks[i]}">
            <p class="lq">{q.q}</p>
            <p class="la"><strong>{say(q.answer)}.</strong> {q.fact} <a href={q.source[1]} target="_blank" rel="noopener">{q.source[0]}</a></p>
          </li>
        {/each}
      </ol>
    {/if}
  </div>
  <GameExtras id={GAME_ID} />
</main>

{#if showModal}
  <ResultModal
    {won} {play} gameId={GAME_ID}
    bucket={countBucket(score)}
    unit="Right answers"
    title={praise(score)}
    answer="{score} out of {COUNT} right"
    share={getShare()}
    onClose={() => showModal = false}
  />
{/if}

<style>
  .marks { display: flex; gap: 5px; margin-bottom: 1rem; }
  .marks i { flex: 1; height: 9px; border-radius: 99px; background: #e4ddcd; transition: background 0.3s; }
  .marks .now { background: #b9ad94; }
  .marks .right { background: #5b9169; }
  .marks .wrong { background: #c8573b; }
  .ask { padding: 1.25rem 1.25rem 1.4rem; text-align: center; border-radius: 12px; }
  .count { font-size: 0.78rem; color: var(--muted); font-weight: 600; }
  .q { font-size: 1.3rem; line-height: 1.3; color: var(--ink); margin: 0.5rem 0 1.1rem; min-height: 6.8rem; display: flex; align-items: center; justify-content: center; text-wrap: balance; }
  .choices { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
  .choice { padding: 1.05rem 0.5rem; font-size: 1.15rem; font-weight: 700; border-radius: 12px; border: 2px solid var(--accent); background: var(--accent); color: var(--paper); cursor: pointer; transition: transform 0.12s, background 0.2s, border-color 0.2s, color 0.2s; }
  .choice span { font-size: 0.8em; margin-right: 0.2rem; }
  .choice:hover:not(:disabled) { background: var(--accent-deep); border-color: var(--accent-deep); }
  .choice:active:not(:disabled) { transform: scale(0.97); }
  .choice:disabled { cursor: default; background: transparent; border-color: var(--rule); color: var(--muted); }
  .choice.right { background: #e9f1ea; border-color: #5b9169; color: #2f6b46; }
  .choice.wrong { background: #f5e8e3; border-color: #c8573b; color: #9c3b28; }
  .reveal { min-height: 9.2rem; padding-top: 1rem; }
  .verdict { font-weight: 700; font-size: 1.1rem; }
  .verdict.right { color: #2f6b46; }
  .verdict.wrong { color: #9c3b28; }
  .fact { color: var(--ink-soft); line-height: 1.5; margin-top: 0.3rem; }
  .src { font-size: 0.78rem; color: var(--muted); margin-top: 0.4rem; }
  .src a, .la a { text-decoration: underline; text-underline-offset: 2px; }
  .next { width: 100%; background: var(--ink); color: var(--paper); padding: 0.85rem; border-radius: 10px; }
  .next.off { visibility: hidden; }
  @media (min-width: 640px) { .q { min-height: 3.6rem; font-size: 1.4rem; } .reveal { min-height: 7.4rem; } }
  @media (max-width: 359px) { .q { min-height: 8.5rem; } .reveal { min-height: 11.7rem; } }
  .again { font-size: 1.2rem; color: var(--ink); margin: 2rem 0 0.7rem; }
  .list { list-style: none; padding: 0; margin: 0; display: grid; gap: 0.6rem; }
  .list li { padding: 0.8rem 1rem; border-left: 4px solid #5b9169; }
  .list li.wrong { border-left-color: #c8573b; }
  .lq { font-weight: 600; color: var(--ink); line-height: 1.35; }
  .la { font-size: 0.9rem; color: var(--ink-soft); line-height: 1.5; margin-top: 0.25rem; overflow-wrap: anywhere; }
  .la a { color: var(--muted); font-size: 0.82rem; white-space: nowrap; }
</style>
