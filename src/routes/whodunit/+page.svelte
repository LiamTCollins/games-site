<script>
  import Seo from '$lib/components/Seo.svelte'
  import GameExtras from '$lib/components/GameExtras.svelte'
  import { indexForDay } from '$lib/utils/daily.js'
  import { getPlay } from '$lib/utils/play.js'
  import { loadGameState, saveGameState, loadStreak, updateStreak } from '$lib/utils/storage.js'
  import { people } from '$lib/data/whodunit.js'
  import PlayInfo from '$lib/components/PlayInfo.svelte'
  import Scene from '$lib/components/Scene.svelte'
  import { MISS } from '$lib/shared/panel.js'
  import ResultModal from '$lib/components/ResultModal.svelte'
  import ResultBar from '$lib/components/ResultBar.svelte'
  import AutocompleteInput from '$lib/components/AutocompleteInput.svelte'

  const allPeople = [...new Set(people.map(p => p.answer))].sort()

  const GAME_ID = 'whodunit'
  const COLOR = '#285b7a'
  const play = getPlay(GAME_ID)
  const gameNumber = play.number
  const puzzle = people[indexForDay(play.day, people.length, 'whodunit')]
  const MAX_CLUES = puzzle.clues.length

  let guesses = []
  let cluesRevealed = 1
  let gameOver = false
  let won = false
  let showModal = false
  let streak = loadStreak(GAME_ID)

  const saved = loadGameState(play.store)
  if (saved?.date === play.key) {
    guesses = saved.guesses
    cluesRevealed = saved.cluesRevealed
    gameOver = saved.done !== false
    won = saved.won
  }

  function normalise(s) {
    return s.toLowerCase().replace(/[^a-z]/g, '')
  }

  function submitGuess(name) {
    if (!name || gameOver) return
    guesses = [...guesses, name]

    if (normalise(name) === normalise(puzzle.answer)) {
      gameOver = true
      won = true
      showModal = true
      streak = updateStreak(GAME_ID, true, play)
      saveGameState(play.store, { date: play.key, guesses, cluesRevealed, won: true })
    } else if (cluesRevealed < MAX_CLUES) {
      cluesRevealed++
      saveGameState(play.store, { date: play.key, guesses, cluesRevealed, won: false, done: false })
    } else {
      gameOver = true
      won = false
      showModal = true
      streak = updateStreak(GAME_ID, false, play)
      saveGameState(play.store, { date: play.key, guesses, cluesRevealed, won: false })
    }
  }

  function getEmojiGrid() {
    const used = guesses.length
    return Array.from({ length: MAX_CLUES }, (_, i) =>
      i < used ? (i === used - 1 && won ? '🟩' : '⬛') : '⬜'
    ).join('')
  }

  function getShare() {
    return { head: `Whodunit #${gameNumber} ${won ? guesses.length : 'X'}/${MAX_CLUES}`, grid: getEmojiGrid(), score: won ? guesses.length : MISS }
  }
</script>

<Seo path="/whodunit" title="Whodunit: Guess the Famous Person, a Daily Clue Game" description="Whodunit is a free daily game where you guess a famous person from clues. Identify the historical figure or celebrity in as few clues as possible." image="whodunit" crumbs={[['Whodunit', '/whodunit']]}
  ld={{ '@type': 'VideoGame', name: 'Whodunit', url: 'https://daily-le.com/whodunit', genre: 'History', gamePlatform: 'Web browser', playMode: 'SinglePlayer', inLanguage: 'en', isAccessibleForFree: true, image: 'https://daily-le.com/og/whodunit.png' }} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-lg mx-auto">

    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <div class="flex items-center gap-3">
        {#if streak.current > 0 && !play.past}<span class="text-xs text-accent">Streak: {streak.current}</span>{/if}
        <span class="text-xs text-slate-500">Day #{gameNumber}</span>
      </div>
    </div>

    <PlayInfo {play} gameId={GAME_ID} route="/whodunit" />
    <div class="mb-5"><Scene id={GAME_ID} p={gameOver ? 1 : guesses.length / (MAX_CLUES)} state={gameOver ? (won ? 'won' : 'lost') : ''} /></div>

    <div class="text-center mb-6">
      <h1 class="text-2xl font-bold text-white mb-1">Whodunit</h1>
      <p class="text-sm text-slate-400">Identify the famous person. Fewer clues = better score.</p>
    </div>

    <!-- Clues -->
    <div class="space-y-2 mb-6">
      {#each puzzle.clues.slice(0, cluesRevealed) as clue, i}
        <div class="clue-card flex gap-3 items-start">
          <span class="tag mt-0.5 shrink-0" style="background:#285b7a22;color:#285b7a">#{i + 1}</span>
          <p class="text-slate-200 text-sm leading-relaxed">{clue}</p>
        </div>
      {/each}
      {#each Array(MAX_CLUES - cluesRevealed) as _, i}
        <div class="clue-card flex gap-3 items-center opacity-30">
          <span class="tag" style="background:#285b7a11;color:#285b7a">#{cluesRevealed + i + 1}</span>
          <p class="text-slate-500 text-sm">Locked. Make a guess to reveal it.</p>
        </div>
      {/each}
    </div>

    <!-- Previous guesses -->
    {#if guesses.length > 0}
      <div class="mb-4 space-y-1.5">
        {#each guesses as g, i}
          <div class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm
            {i === guesses.length - 1 && won ? 'result-correct' : 'result-wrong'} card">
            <span>{i === guesses.length - 1 && won ? '✓' : '✗'}</span>
            <span>{g}</span>
          </div>
        {/each}
      </div>
    {/if}

    <!-- Input -->
    {#if !gameOver}
      <AutocompleteInput options={allPeople} placeholder="Type a famous person..." color={COLOR} onSubmit={submitGuess} />
      <p class="text-xs text-slate-600 mt-2 text-center">Clue {cluesRevealed}/{MAX_CLUES} revealed · Wrong guess reveals next clue</p>
    {/if}

    {#if gameOver}
      <ResultBar gameId={GAME_ID} past={play.past} {won} answer={puzzle.answer} share={getShare()} {play} color="#285b7a" onShowModal={() => showModal = true} />
    {/if}

  </div>
  <GameExtras id="whodunit" />
</main>

{#if showModal}
  <ResultModal
    {won}
    {play}
    gameId={GAME_ID}
    bucket={won ? guesses.length : MISS}
    max={MAX_CLUES}
    unit="Clues seen"
    answer={puzzle.answer}
    share={getShare()}
    onClose={() => showModal = false}
  />
{/if}
