<script>
  import Seo from '$lib/components/Seo.svelte'
  import GameExtras from '$lib/components/GameExtras.svelte'
  import { indexForDay } from '$lib/utils/daily.js'
  import { getPlay } from '$lib/utils/play.js'
  import { loadGameState, saveGameState, loadStreak, updateStreak } from '$lib/utils/storage.js'
  import { capitals, allCapitalsUnique } from '$lib/data/capitdle.js'
  import PlayInfo from '$lib/components/PlayInfo.svelte'
  import Scene from '$lib/components/Scene.svelte'
  import { MISS } from '$lib/shared/panel.js'
  import ResultModal from '$lib/components/ResultModal.svelte'
  import ResultBar from '$lib/components/ResultBar.svelte'
  import AutocompleteInput from '$lib/components/AutocompleteInput.svelte'

  const GAME_ID = 'capitdle'
  const COLOR = '#285b7a'
  const MAX_GUESSES = 4
  const play = getPlay(GAME_ID)
  const gameNumber = play.number
  const puzzle = capitals[indexForDay(play.day, capitals.length, 'capitdle')]

  let guesses = []
  let gameOver = false
  let won = false
  let showModal = false
  let streak = loadStreak(GAME_ID)

  const saved = loadGameState(play.store)
  if (saved?.date === play.key) {
    guesses = saved.guesses
    gameOver = saved.done !== false
    won = saved.won
  }

  function onGuess(name) {
    if (gameOver) return
    const accepted = [puzzle.answer, ...(puzzle.alsoAccepted || [])].map(a => a.toLowerCase())
    const correct = accepted.includes(name.toLowerCase())
    guesses = [...guesses, { name, correct }]

    if (correct) {
      gameOver = true; won = true; showModal = true
      streak = updateStreak(GAME_ID, true, play)
      saveGameState(play.store, { date: play.key, guesses, won: true })
    } else if (guesses.length >= MAX_GUESSES) {
      gameOver = true; won = false; showModal = true
      streak = updateStreak(GAME_ID, false, play)
      saveGameState(play.store, { date: play.key, guesses, won: false })
    } else {
      saveGameState(play.store, { date: play.key, guesses, won: false, done: false })
    }
  }

  function getEmojiGrid() {
    const r = guesses.map(g => g.correct ? '🟩' : '🟥').join('')
    const pad = '⬜'.repeat(Math.max(0, MAX_GUESSES - guesses.length))
    return r + pad
  }

  function getShare() {
    return { head: `Capitdle #${gameNumber} ${won ? guesses.length : 'X'}/${MAX_GUESSES}`, grid: getEmojiGrid(), score: won ? guesses.length : MISS }
  }
</script>

<Seo path="/capitdle" title="Capitdle: Guess the Capital City, a Daily Geography Game" description="Capitdle is a free daily geography game. Name the capital city of a country in four guesses. A new country every day." image="capitdle" crumbs={[['Capitdle', '/capitdle']]}
  ld={{ '@type': 'VideoGame', name: 'Capitdle', url: 'https://daily-le.com/capitdle', genre: 'Geography', gamePlatform: 'Web browser', playMode: 'SinglePlayer', inLanguage: 'en', isAccessibleForFree: true, image: 'https://daily-le.com/og/capitdle.png' }} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-lg mx-auto">

    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <div class="flex items-center gap-3">
        {#if streak.current > 0 && !play.past}<span class="text-xs text-accent">Streak: {streak.current}</span>{/if}
        <span class="text-xs text-slate-500">Day #{gameNumber}</span>
      </div>
    </div>

    <PlayInfo {play} gameId={GAME_ID} route="/capitdle" />
    <div class="mb-5"><Scene id={GAME_ID} p={gameOver ? 1 : guesses.length / (MAX_GUESSES)} state={gameOver ? (won ? 'won' : 'lost') : ''} /></div>

    <div class="text-center mb-6">
      <h1 class="text-2xl font-bold text-white mb-1">Capitdle</h1>
      <p class="text-sm text-slate-400">Name the <span class="text-accent font-semibold">capital city</span>.</p>
    </div>

    <!-- Country prompt -->
    <div class="card p-10 text-center mb-4" style="border-color:var(--rule)">
      <p class="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Country</p>
      <p class="text-4xl font-bold text-white">{puzzle.country}</p>
    </div>

    {#if guesses.length > 0}
      <div class="space-y-1.5 mb-4">
        {#each guesses as g}
          <div class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm card {g.correct ? 'result-correct' : 'result-wrong'}">
            <span class="font-semibold">{g.name}</span>
            <span class="ml-auto text-xs opacity-80">{g.correct ? '✓ Correct!' : '✗ Wrong'}</span>
          </div>
        {/each}
      </div>
    {/if}

    {#if !gameOver}
      <AutocompleteInput options={allCapitalsUnique} placeholder="Type a capital..." color={COLOR} onSubmit={onGuess} />
      <p class="text-xs text-slate-600 mt-2 text-center">{guesses.length}/{MAX_GUESSES} guesses used</p>
    {/if}

    {#if gameOver}
      <ResultBar gameId={GAME_ID} past={play.past} {won} answer={puzzle.answer} share={getShare()} {play} color={COLOR} onShowModal={() => showModal = true} />
    {/if}

  </div>
  <GameExtras id="capitdle" />
</main>

{#if showModal}
  <ResultModal
    {won}
    {play}
    gameId={GAME_ID}
    bucket={won ? guesses.length : MISS}
    max={MAX_GUESSES}
    unit="Guesses used"
    answer={puzzle.answer}
    share={getShare()}
    onClose={() => showModal = false}
  />
{/if}
