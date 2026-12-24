<script>
  import Seo from '$lib/components/Seo.svelte'
  import Explain from '$lib/components/Explain.svelte'
  import GameExtras from '$lib/components/GameExtras.svelte'
  import { indexForDay } from '$lib/utils/daily.js'
  import { getPlay } from '$lib/utils/play.js'
  import { loadGameState, saveGameState, loadStreak, updateStreak } from '$lib/utils/storage.js'
  import { sports } from '$lib/data/sportle.js'
  import PlayInfo from '$lib/components/PlayInfo.svelte'
  import Scene from '$lib/components/Scene.svelte'
  import { MISS } from '$lib/shared/panel.js'
  import ResultModal from '$lib/components/ResultModal.svelte'
  import ResultBar from '$lib/components/ResultBar.svelte'

  const GAME_ID = 'sportle'
  const COLOR = '#285b7a'
  const play = getPlay(GAME_ID)
  const gameNumber = play.number
  const puzzle = sports[indexForDay(play.day, sports.length, 'sportle')]
  const MAX_CLUES = puzzle.clues.length
  const MAX_GUESSES = 3

  // Guess bank, in alphabetical order so a sport is easy to find
  const allSports = [...new Set(sports.map(s => s.answer))].sort((a, b) => a.localeCompare(b, 'en'))

  let cluesRevealed = 1
  let selected = null       // currently highlighted tile
  let wrong = []            // wrong picks: { name, clue } with the clue on show at the time
  let gameOver = false
  let won = false
  let showModal = false
  let streak = loadStreak(GAME_ID)

  const saved = loadGameState(play.store)
  if (saved?.date === play.key) {
    cluesRevealed = saved.cluesRevealed
    selected = saved.selected
    gameOver = saved.done !== false
    won = saved.won
    // Saves from when there was a single guess have no list.
    wrong = saved.wrong ?? (gameOver && !won ? [{ name: saved.selected, clue: cluesRevealed }] : [])
  }

  function revealNextClue() {
    if (cluesRevealed >= MAX_CLUES) return
    cluesRevealed++
    saveProgress()
  }

  function saveProgress() {
    saveGameState(play.store, { date: play.key, cluesRevealed, selected: null, wrong, won: false, done: false })
  }

  function selectSport(name) {
    if (gameOver || isWrong[name]) return
    selected = name
  }

  function submitGuess() {
    if (!selected || gameOver) return

    won = selected === puzzle.answer
    if (!won) {
      wrong = [...wrong, { name: selected, clue: cluesRevealed }]
      if (wrong.length < MAX_GUESSES) {
        // A wrong pick costs a clue.
        selected = null
        if (cluesRevealed < MAX_CLUES) cluesRevealed++
        saveProgress()
        return
      }
    }
    gameOver = true
    showModal = true
    streak = updateStreak(GAME_ID, won, play)
    saveGameState(play.store, { date: play.key, cluesRevealed, selected, wrong, won })
  }

  $: isWrong = Object.fromEntries(wrong.map(w => [w.name, true]))
  $: left = MAX_GUESSES - wrong.length

  function getEmojiGrid() {
    const used = cluesRevealed
    return Array.from({ length: MAX_CLUES }, (_, i) => i >= used ? '⬜' : won && i === used - 1 ? '🟩' : wrong.some(w => w.clue === i + 1) ? '🟥' : '🟧').join('')
  }

  function getShare() {
    return { head: `Sportle #${gameNumber} ${won ? cluesRevealed : 'X'}/${MAX_CLUES} clues`, grid: getEmojiGrid(), score: won ? cluesRevealed : MISS }
  }
</script>

<Seo path="/sportle" title="Sportle: Guess the Sport, a Daily Sports Guessing Game" description="Sportle is a free daily sports guessing game. Name the sport from its description, from soccer to kabaddi. A new sport every day." image="sportle" crumbs={[['Sportle', '/sportle']]}
  ld={{ '@type': 'VideoGame', name: 'Sportle', url: 'https://daily-le.com/sportle', genre: 'Sports', gamePlatform: 'Web browser', playMode: 'SinglePlayer', inLanguage: 'en', isAccessibleForFree: true, image: 'https://daily-le.com/og/sportle.png' }} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-lg mx-auto">

    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <div class="flex items-center gap-3">
        {#if streak.current > 0 && !play.past}<span class="text-xs text-accent">Streak: {streak.current}</span>{/if}
        <span class="text-xs text-slate-500">Day #{gameNumber}</span>
      </div>
    </div>

    <PlayInfo {play} gameId={GAME_ID} route="/sportle" />
    <div class="mb-5"><Scene id={GAME_ID} p={gameOver ? 1 : (cluesRevealed - 1) / (MAX_CLUES)} state={gameOver ? (won ? 'won' : 'lost') : ''} /></div>

    <div class="text-center mb-6">
      <h1 class="text-2xl font-bold text-white mb-1">Sportle</h1>
      <p class="text-sm text-slate-400">Reveal clues, then pick the sport from the bank. <span class="text-accent font-semibold">Three guesses.</span> A wrong one reveals the next clue.</p>
    </div>

    <!-- Clues -->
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

    <!-- Reveal next clue button -->
    {#if !gameOver && cluesRevealed < MAX_CLUES}
      <button class="btn btn-ghost w-full mb-6 text-sm" on:click={revealNextClue}>
        Reveal clue #{cluesRevealed + 1} ↓
      </button>
    {:else if !gameOver}
      <div class="mb-6"></div>
    {/if}

    <!-- Guess bank -->
    {#if !gameOver}
      <p class="text-xs text-slate-500 mb-3 text-center" aria-live="polite">
        {#if wrong.length}Not {wrong[wrong.length - 1].name}. {left} {left === 1 ? 'guess' : 'guesses'} left.{:else}Select a sport from the bank, then confirm{/if}
      </p>
      <div class="flex flex-wrap gap-2 mb-4">
        {#each allSports as sport}
          <button
            class="px-3 py-1.5 rounded text-sm font-medium border transition-all"
            disabled={isWrong[sport]}
            style={isWrong[sport]
              ? 'background:#f5e8e3; border-color:#e2c7bb; color:#9c3b28; text-decoration:line-through;'
              : selected === sport
              ? `background:${COLOR}; border-color:${COLOR}; color:var(--paper);`
              : 'background:var(--paper-raised); border-color:var(--rule); color:var(--ink-soft);'}
            on:click={() => selectSport(sport)}
          >
            {sport}
          </button>
        {/each}
      </div>

      <button
        class="btn w-full text-white"
        style="background:#285b7a"
        on:click={submitGuess}
        disabled={!selected}
      >
        {selected ? `Submit: ${selected}` : 'Select a sport above'}
      </button>

    {:else}
      <!-- Result state: show which was correct -->
      <div class="flex flex-wrap gap-2 mb-4">
        {#each allSports as sport}
          <div
            class="px-3 py-1.5 rounded text-sm font-medium border"
            style={sport === puzzle.answer
              ? 'background:#e9f1ea; border-color:#c2d9c6; color:#2f6b46;'
              : isWrong[sport]
              ? 'background:#f5e8e3; border-color:#e2c7bb; color:#9c3b28;'
              : 'background:transparent; border-color:var(--rule); color:var(--muted);'}
          >
            {sport}
          </div>
        {/each}
      </div>
    {/if}

    {#if gameOver}
      <Explain title={puzzle.answer} />
      <ResultBar gameId={GAME_ID} past={play.past} {won} answer={puzzle.answer} share={getShare()} {play} color={COLOR} onShowModal={() => showModal = true} />
    {/if}

  </div>
  <GameExtras id="sportle" />
</main>

{#if showModal}
  <ResultModal
    {won}
    {play}
    gameId={GAME_ID}
    bucket={won ? cluesRevealed : MISS}
    max={MAX_CLUES}
    unit="Clues seen"
    answer={puzzle.answer}
    share={getShare()}
    onClose={() => showModal = false}
  />
{/if}
