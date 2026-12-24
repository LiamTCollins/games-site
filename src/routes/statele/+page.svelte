<script>
  import Seo from '$lib/components/Seo.svelte'
  import GameExtras from '$lib/components/GameExtras.svelte'
  import { indexForDay } from '$lib/utils/daily.js'
  import { getPlay } from '$lib/utils/play.js'
  import { loadGameState, saveGameState, loadStreak, updateStreak } from '$lib/utils/storage.js'
  import { cities } from '$lib/data/statele.js'
  import PlayInfo from '$lib/components/PlayInfo.svelte'
  import Scene from '$lib/components/Scene.svelte'
  import { MISS } from '$lib/shared/panel.js'
  import ResultModal from '$lib/components/ResultModal.svelte'
  import ResultBar from '$lib/components/ResultBar.svelte'
  import AutocompleteInput from '$lib/components/AutocompleteInput.svelte'

  const US_STATES = [
    'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','Florida','Georgia',
    'Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland',
    'Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey',
    'New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina',
    'South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming',
    'District of Columbia','Puerto Rico','Guam','U.S. Virgin Islands','American Samoa','Northern Mariana Islands'
  ].sort()

  const GAME_ID = 'statele'
  const COLOR = '#285b7a'
  const play = getPlay(GAME_ID)
  const gameNumber = play.number
  const puzzle = cities[indexForDay(play.day, cities.length, 'statele')]
  const MAX_CLUES = puzzle.clues.length

  let guesses = []
  let cluesRevealed = 0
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

    if (normalise(name) === normalise(puzzle.state)) {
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
    const total = MAX_CLUES + 1
    return Array.from({ length: total }, (_, i) =>
      i < guesses.length ? (i === guesses.length - 1 && won ? '🟩' : '⬛') : '⬜'
    ).join('')
  }

  function getShare() {
    return { head: `Statele #${gameNumber} ${won ? guesses.length : 'X'}/${MAX_CLUES + 1}`, grid: getEmojiGrid(), score: won ? guesses.length : MISS }
  }
</script>

<Seo path="/statele" title="Statele: Guess the US State From a City, a Daily Game" description="Statele is a free daily US geography game. Name the state or territory a city belongs to. A new city every day." image="statele" crumbs={[['Statele', '/statele']]}
  ld={{ '@type': 'VideoGame', name: 'Statele', url: 'https://daily-le.com/statele', genre: 'Geography', gamePlatform: 'Web browser', playMode: 'SinglePlayer', inLanguage: 'en', isAccessibleForFree: true, image: 'https://daily-le.com/og/statele.png' }} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-lg mx-auto">

    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <div class="flex items-center gap-3">
        {#if streak.current > 0 && !play.past}<span class="text-xs text-accent">Streak: {streak.current}</span>{/if}
        <span class="text-xs text-slate-500">Day #{gameNumber}</span>
      </div>
    </div>

    <PlayInfo {play} gameId={GAME_ID} route="/statele" />
    <div class="mb-5"><Scene id={GAME_ID} p={gameOver ? 1 : guesses.length / (MAX_CLUES + 1)} state={gameOver ? (won ? 'won' : 'lost') : ''} /></div>

    <div class="text-center mb-6">
      <h1 class="text-2xl font-bold text-white mb-1">Statele</h1>
      <p class="text-sm text-slate-400">Name the US state or territory this city is in.</p>
    </div>

    <!-- City display -->
    <div class="card p-8 text-center mb-6" style="border-color:var(--rule)">
      <p class="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">City</p>
      <p class="text-5xl font-bold text-white">{puzzle.city}</p>
    </div>

    <!-- Progressive clues -->
    {#if cluesRevealed > 0}
      <div class="space-y-2 mb-4">
        {#each puzzle.clues.slice(0, cluesRevealed) as clue, i}
          <div class="clue-card flex gap-3 items-start">
            <span class="tag mt-0.5 shrink-0" style="background:#285b7a22;color:#285b7a">#{i + 1}</span>
            <p class="text-slate-200 text-sm leading-relaxed">{clue}</p>
          </div>
        {/each}
        {#each Array(MAX_CLUES - cluesRevealed) as _, i}
          <div class="clue-card flex gap-3 items-center opacity-30">
            <span class="tag" style="background:#285b7a11;color:#285b7a">#{cluesRevealed + i + 1}</span>
            <p class="text-slate-500 text-sm">Locked</p>
          </div>
        {/each}
      </div>
    {:else if !gameOver}
      <p class="text-slate-500 text-xs text-center mb-4">Wrong guess reveals a clue about the city.</p>
    {/if}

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

    {#if !gameOver}
      <AutocompleteInput options={US_STATES} placeholder="State or territory..." color={COLOR} onSubmit={submitGuess} />
      <p class="text-xs text-slate-600 mt-2 text-center">{guesses.length} guesses · Wrong guess reveals a clue</p>
    {/if}

    {#if gameOver}
      <ResultBar gameId={GAME_ID} past={play.past} {won} answer={puzzle.state} share={getShare()} {play} color="#285b7a" onShowModal={() => showModal = true} />
    {/if}

  </div>
  <GameExtras id="statele" />
</main>

{#if showModal}
  <ResultModal
    {won}
    {play}
    gameId={GAME_ID}
    bucket={won ? guesses.length : MISS}
    max={MAX_CLUES + 1}
    unit="Guesses used"
    answer={puzzle.state}
    share={getShare()}
    onClose={() => showModal = false}
  />
{/if}
