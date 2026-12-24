<script>
  import Seo from '$lib/components/Seo.svelte'
  import GameExtras from '$lib/components/GameExtras.svelte'
  import { onDestroy } from 'svelte'
  import { getDailyNumber, getTodayKey } from '$lib/utils/daily.js'
  import { loadGameState, saveGameState } from '$lib/utils/storage.js'
  import { get } from 'svelte/store'
  import { page } from '$app/stores'
  import { challengeOf } from '$lib/utils/play.js'
  import PlayInfo from '$lib/components/PlayInfo.svelte'
  import Scene from '$lib/components/Scene.svelte'
  import { timingBucket } from '$lib/shared/panel.js'
  import ResultModal from '$lib/components/ResultModal.svelte'
  import ResultBar from '$lib/components/ResultBar.svelte'

  const GAME_ID = 'blindtap'
  const TARGET = 5000
  const todayKey = getTodayKey()
  const gameNumber = getDailyNumber()
  const play = { past: false, number: gameNumber, vs: challengeOf(GAME_ID, get(page).url) }

  let phase = 'ready' // ready | running | done
  let elapsed = 0
  let score = null
  let timer = null
  let startTime = null
  let showModal = false
  let firstElapsed = 0
  let counted = null   // the first attempt of the day, in ms off: the one that counts

  const saved = loadGameState(GAME_ID)
  if (saved?.date === todayKey) {
    phase = 'done'
    elapsed = saved.elapsed
    score = saved.score
    counted = saved.score
    firstElapsed = saved.elapsed
  }

  function startRun() {
    phase = 'running'
    startTime = performance.now()
    timer = setInterval(() => {}, 100) // keep tick alive
  }

  function stop() {
    if (phase !== 'running') return
    clearInterval(timer)
    elapsed = performance.now() - startTime
    score = Math.round(Math.abs(elapsed - TARGET))
    phase = 'done'
    if (counted === null) {
      counted = score
      firstElapsed = elapsed
      showModal = true
      saveGameState(GAME_ID, { date: todayKey, elapsed, score })
    }
  }

  function handleKey(e) {
    if (e.code === 'Space') {
      e.preventDefault()
      if (phase === 'ready') startRun()
      else if (phase === 'running') stop()
    }
  }

  onDestroy(() => { if (timer) clearInterval(timer) })

  $: elapsedSec = (elapsed / 1000).toFixed(3)
  $: scoreLabel = score === null ? '' : score < 50 ? 'Uncanny' : score < 200 ? 'Excellent' : score < 500 ? 'Good' : score < 1000 ? 'Close' : 'Keep practicing'

  function getShare() {
    return { head: `Blindtap #${gameNumber}`, grid: `👆 ${(firstElapsed / 1000).toFixed(3)}s, ${counted} ms off`, score: counted }
  }
</script>

<svelte:window on:keydown={handleKey} />
<Seo path="/blindtap" title="Blindtap: the 5-Second Timer Challenge With No Clock" description="Blindtap is a free daily time-perception game. Tap after exactly five seconds with no visible timer to guide you. A new challenge every day." image="blindtap" crumbs={[['Blindtap', '/blindtap']]}
  ld={{ '@type': 'VideoGame', name: 'Blindtap', url: 'https://daily-le.com/blindtap', genre: 'Reflex', gamePlatform: 'Web browser', playMode: 'SinglePlayer', inLanguage: 'en', isAccessibleForFree: true, image: 'https://daily-le.com/og/blindtap.png' }} />

<main class="min-h-screen flex flex-col items-center px-4 py-10">
  <div class="w-full max-w-sm">

    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <span class="text-xs text-slate-500">Day #{gameNumber}</span>
    </div>

    <PlayInfo {play} gameId={GAME_ID} route="/blindtap" />
    <div class="mb-5"><Scene id={GAME_ID} state={phase === 'done' ? (score <= 400 ? 'won' : 'lost') : phase === 'running' ? 'run' : ''} /></div>

    <div class="text-center mb-8">
      <h1 class="text-2xl font-bold text-white mb-1">Blindtap</h1>
      <p class="text-sm text-slate-400">No timer. Press start, then tap STOP after exactly <span class="text-accent font-semibold">5 seconds</span>.</p>
    </div>

    <!-- Display -->
    <div class="card p-10 text-center mb-6" style="border-color: var(--rule)">
      {#if phase === 'ready'}
        <div class="text-5xl mb-2">👆</div>
        <p class="text-slate-400 text-sm">Feel the rhythm. No peeking.</p>
      {:else if phase === 'running'}
        <div class="text-5xl mb-2 animate-pulse">⏳</div>
        <p class="text-accent font-semibold">Counting… tap when you feel 5 seconds.</p>
      {:else}
        <div class="text-5xl font-mono font-bold tabular-nums mb-2"
          class:text-green-400={score < 200}
          class:text-yellow-400={score >= 200 && score < 700}
          class:text-red-400={score >= 700}>
          {elapsedSec}s
        </div>
        <p class="text-slate-400 text-sm">{score}ms off target · {scoreLabel}</p>
      {/if}
    </div>

    {#if phase === 'ready'}
      <button class="btn w-full text-white text-lg py-4" style="background:#285b7a" on:click={startRun}>
        START
      </button>
    {:else if phase === 'running'}
      <button class="btn w-full text-white text-lg py-4" style="background:#285b7a" on:click={stop}>
        STOP
      </button>
    {:else}
      <button class="btn w-full btn-ghost" on:click={startRun}>Try Again*</button>
      <p class="text-center text-xs text-slate-600 mt-2">*Only your first attempt counts for the day</p>
    {/if}

    {#if phase === 'done'}
      <ResultBar gameId={GAME_ID} won={counted <= 400} answer="{(firstElapsed / 1000).toFixed(3)}s" share={getShare()} {play} color="#285b7a" onShowModal={() => showModal = true} />
    {/if}

  </div>
  <GameExtras id="blindtap" />
</main>

{#if showModal}
  <ResultModal
    won={counted <= 400}
    {play}
    gameId={GAME_ID}
    bucket={timingBucket(counted)}
    unit="Milliseconds off"
    answer="{(firstElapsed / 1000).toFixed(3)} seconds, {counted} ms off"
    share={getShare()}
    onClose={() => showModal = false}
  />
{/if}
