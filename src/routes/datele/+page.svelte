<script>
  import Seo from '$lib/components/Seo.svelte'
  import GameExtras from '$lib/components/GameExtras.svelte'
  import { indexForDay } from '$lib/utils/daily.js'
  import { getPlay } from '$lib/utils/play.js'
  import { loadGameState, saveGameState, loadStreak, updateStreak } from '$lib/utils/storage.js'
  import { events } from '$lib/data/datele.js'
  import PlayInfo from '$lib/components/PlayInfo.svelte'
  import Scene from '$lib/components/Scene.svelte'
  import { syncResults } from '$lib/utils/results.js'
  import { MISS } from '$lib/shared/panel.js'
  import ResultModal from '$lib/components/ResultModal.svelte'
  import ResultBar from '$lib/components/ResultBar.svelte'

  const GAME_ID = 'datele'
  const COLOR = '#285b7a'
  const MAX_GUESSES = 6
  const play = getPlay(GAME_ID)
  const gameNumber = play.number
  const puzzle = events[indexForDay(play.day, events.length, 'datele')]

  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

  let guesses = []     // [{month, year}]
  let month = ''       // 1-12 string
  let year = ''        // number string
  let gameOver = false
  let won = false
  let showModal = false
  let streak = loadStreak(GAME_ID)

  // Bonus round
  let bonusActive = false
  let dayGuess = ''
  let bonusWon = null

  const dateLabel = puzzle.dayUnknown
    ? `${MONTHS[puzzle.month - 1]} ${puzzle.year}`
    : `${MONTHS[puzzle.month - 1]} ${puzzle.day}, ${puzzle.year}`

  function ordinal(n) {
    const s = ['th', 'st', 'nd', 'rd'], v = n % 100
    return n + (s[(v - 20) % 10] || s[v] || s[0])
  }

  const saved = loadGameState(play.store)
  if (saved?.date === play.key) {
    guesses = saved.guesses
    gameOver = saved.done !== false
    won = saved.won
    bonusWon = saved.bonusWon ?? null
    bonusActive = won && !puzzle.dayUnknown
  }

  function submitGuess() {
    const m = parseInt(month)
    const y = parseInt(year)
    if (!m || !y || m < 1 || m > 12 || y < 1 || y > 2100) return
    if (gameOver) return

    const feedback = getFeedback(m, y)
    guesses = [...guesses, { month: m, year: y, feedback }]

    if (m === puzzle.month && y === puzzle.year) {
      gameOver = true
      won = true
      // Some events have no recorded exact day, so they skip the bonus round.
      bonusActive = !puzzle.dayUnknown
      if (puzzle.dayUnknown) showModal = true
      else syncResults(GAME_ID, play, guesses.length) // the results open after the bonus round
      streak = updateStreak(GAME_ID, true, play)
      saveGameState(play.store, { date: play.key, guesses, won: true, bonusWon: null })
    } else if (guesses.length >= MAX_GUESSES) {
      gameOver = true
      won = false
      showModal = true
      streak = updateStreak(GAME_ID, false, play)
      saveGameState(play.store, { date: play.key, guesses, won: false, bonusWon: null })
    } else {
      saveGameState(play.store, { date: play.key, guesses, won: false, done: false })
    }

    month = ''
    year = ''
  }

  function getFeedback(m, y) {
    const guessVal = y * 12 + m
    const ansVal = puzzle.year * 12 + puzzle.month
    const diff = guessVal - ansVal
    const absDiff = Math.abs(diff)

    if (diff === 0) return { label: '✓ Correct!', type: 'correct' }
    const dir = diff > 0 ? 'too late' : 'too early'
    if (absDiff <= 2) return { label: `Very close, ${dir}`, type: 'close' }
    if (absDiff <= 12) return { label: `Within a year, ${dir}`, type: 'warm' }
    if (absDiff <= 60) return { label: `Within 5 years, ${dir}`, type: 'cool' }
    return { label: `More than 5 years off, ${dir}`, type: 'cold' }
  }

  function submitBonus() {
    const d = parseInt(dayGuess)
    if (!d || d < 1 || d > 31) return
    bonusWon = d === puzzle.day
    saveGameState(play.store, { date: play.key, guesses, won: true, bonusWon })
    showModal = true
  }

  // One square per guess. The guessed dates stay out of it, so that nobody is spoiled.
  function getShare() {
    const row = guesses.map(g => ({ correct: '🟩', close: '🟨', warm: '🟧' })[g.feedback.type] ?? '⬛').join('')
    return { head: `Datele #${gameNumber} ${won ? guesses.length : 'X'}/${MAX_GUESSES}`, grid: row + (bonusWon ? ' 🎯' : ''), score: won ? guesses.length : MISS }
  }

  function feedbackClass(type) {
    if (type === 'correct') return 'result-correct'
    if (type === 'close') return 'result-close'
    if (type === 'warm') return 'result-close'
    return 'result-wrong'
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !bonusActive) submitGuess()
  }
</script>

<Seo path="/datele" title="Datele: Guess the Date in History, a Daily History Game" description="Datele is a free daily history game. Guess the month and year of a famous historical event, then the exact day for a bonus point." image="datele" crumbs={[['Datele', '/datele']]}
  ld={{ '@type': 'VideoGame', name: 'Datele', url: 'https://daily-le.com/datele', genre: 'History', gamePlatform: 'Web browser', playMode: 'SinglePlayer', inLanguage: 'en', isAccessibleForFree: true, image: 'https://daily-le.com/og/datele.png' }} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-lg mx-auto">

    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <div class="flex items-center gap-3">
        {#if streak.current > 0 && !play.past}<span class="text-xs text-accent">Streak: {streak.current}</span>{/if}
        <span class="text-xs text-slate-500">Day #{gameNumber}</span>
      </div>
    </div>

    <PlayInfo {play} gameId={GAME_ID} route="/datele" />
    <div class="mb-5"><Scene id={GAME_ID} p={gameOver ? 1 : guesses.length / (MAX_GUESSES)} state={gameOver ? (won ? 'won' : 'lost') : ''} /></div>

    <div class="text-center mb-6">
      <h1 class="text-2xl font-bold text-white mb-1">Datele</h1>
      <p class="text-sm text-slate-400">Guess the <span class="text-accent font-semibold">month and year</span> of a historical event.</p>
    </div>

    <!-- Event -->
    <div class="card p-5 mb-6" style="border-color:var(--rule)">
      <p class="text-white leading-relaxed font-medium">{puzzle.event}</p>
      {#if puzzle.hint && (gameOver || guesses.length >= 3)}
        <p class="text-slate-400 text-sm mt-3 pt-3" style="border-top:1px solid var(--rule)">💡 {puzzle.hint}</p>
      {/if}
    </div>

    <!-- Previous guesses -->
    {#if guesses.length > 0}
      <div class="space-y-1.5 mb-4">
        {#each guesses as g}
          <div class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm card {feedbackClass(g.feedback.type)}">
            <span class="font-semibold tabular-nums">{MONTHS[g.month - 1]} {g.year}</span>
            <span class="ml-auto text-xs opacity-80">{g.feedback.label}</span>
          </div>
        {/each}
      </div>
    {/if}

    <!-- Input -->
    {#if !gameOver}
      <div class="flex gap-2" on:keydown={handleKey}>
        <select
          class="input-field flex-none w-28"
          bind:value={month}
        >
          <option value="">Month</option>
          {#each MONTHS as m, i}
            <option value={i + 1}>{m}</option>
          {/each}
        </select>
        <input
          class="input-field"
          type="number"
          placeholder="Year (e.g. 1969)"
          bind:value={year}
          min="1"
          max="2100"
        />
        <button
          class="btn text-white shrink-0"
          style="background:#285b7a"
          on:click={submitGuess}
          disabled={!month || !year}
        >
          Guess
        </button>
      </div>
      <p class="text-xs text-slate-600 mt-2 text-center">{guesses.length}/{MAX_GUESSES} guesses used · Hint appears after 3 wrong guesses</p>
    {/if}

    <!-- Bonus round -->
    {#if bonusActive}
      <div class="card mt-4 p-5" style="border-color:var(--rule)">
        <p class="text-accent font-semibold mb-1">🎯 Bonus Round!</p>
        <p class="text-slate-300 text-sm mb-4">You got the month and year. Now guess the exact <strong class="text-white">day</strong> (1–31) for a bonus point.</p>
        {#if bonusWon === null}
          <div class="flex gap-2">
            <input
              class="input-field"
              type="number"
              placeholder="Day (e.g. 20)"
              bind:value={dayGuess}
              min="1"
              max="31"
            />
            <button class="btn text-white shrink-0" style="background:#285b7a" on:click={submitBonus} disabled={!dayGuess}>
              Guess
            </button>
          </div>
        {:else if bonusWon}
          <p class="text-green-400 font-semibold">🎯 Correct! The date was the {ordinal(puzzle.day)}.</p>
        {:else}
          <p class="text-red-400">The day was the <span class="font-bold text-white">{ordinal(puzzle.day)}</span>.</p>
        {/if}
      </div>
    {/if}

    {#if won && puzzle.dayUnknown}
      <div class="card mt-4 p-5" style="border-color:var(--rule)">
        <p class="text-slate-300 text-sm">No exact day is recorded for this event, so there is no bonus round.</p>
      </div>
    {/if}

    {#if gameOver}
      <ResultBar gameId={GAME_ID} past={play.past} {won} answer={dateLabel} share={getShare()} {play} color="#285b7a" onShowModal={() => showModal = true} />
    {/if}

  </div>
  <GameExtras id="datele" />
</main>

{#if showModal}
  <ResultModal
    {won}
    {play}
    gameId={GAME_ID}
    bucket={won ? guesses.length : MISS}
    max={MAX_GUESSES}
    unit="Guesses used"
    answer={dateLabel}
    share={getShare()}
    onClose={() => showModal = false}
  />
{/if}

<style>
  select.input-field option { background: #fffdf9; }
</style>
