<script>
  import Seo from '$lib/components/Seo.svelte'
  import { onMount } from 'svelte'
  import { games } from '$lib/data/games.js'
  import GameCard from '$lib/components/GameCard.svelte'
  import { getTodayKey, getDailyNumber } from '$lib/utils/daily.js'
  import { loadGameState, loadStreak, isFinished } from '$lib/utils/storage.js'
  import { myRecord } from '$lib/utils/results.js'
  import { shareText, sendText } from '$lib/shared/share.js'
  import { myToken, syncGroups, standingLine } from '$lib/utils/groups.js'
  import Scene from '$lib/components/Scene.svelte'

  export let data

  let results = {}    // game id -> '', 'won' or 'lost'
  let gameStreaks = {}
  let copied = false
  let groups = []
  const todayKey = getTodayKey()
  const dayNumber = getDailyNumber()
  const timing = id => id === 'reaction' || id === 'blindtap'

  onMount(() => {
    const r = {}, st = {}
    for (const g of games) {
      const s = loadGameState(g.id)
      const done = isFinished(s, todayKey)
      r[g.id] = !done ? '' : (timing(g.id) ? s.score <= 400 : s.won) ? 'won' : 'lost'
      st[g.id] = timing(g.id) ? myRecord(g.id).streak : loadStreak(g.id).current
    }
    results = r
    gameStreaks = st
    if (myToken()) syncGroups().then(g => (groups = g ?? []))
  })

  $: playedCount = games.filter(g => results[g.id]).length
  $: solvedCount = games.filter(g => results[g.id] === 'won').length

  async function shareDay() {
    const row = games.map(g => results[g.id] === 'won' ? '🟩' : results[g.id] ? '🟥' : '⬜').join('')
    const text = shareText({ head: `daily-le Day ${dayNumber}: ${solvedCount} solved, ${playedCount} of ${games.length} played`, grid: row, url: 'https://daily-le.com' })
    if (await sendText(text) === 'copied') {
      copied = true
      setTimeout(() => (copied = false), 2000)
    }
  }

  const jsonLd = [
      {
        '@type': 'WebSite',
        name: 'daily-le',
        alternateName: ['daily-le.com', 'dailyle', 'daily le'],
        url: 'https://daily-le.com/',
        description: 'Twelve free daily puzzle games covering geography, history, science, sports, and language.'
      },
      {
        '@type': 'ItemList',
        name: 'Daily Games',
        itemListElement: games.map((g, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: g.name,
          url: `https://daily-le.com${g.route}`,
          description: g.description
        }))
      }
  ]
</script>

<Seo path="/" title="Daily Le Games: 12 Free Puzzles, New Every Day | daily-le" description="Play 12 free -le games in one place. Guess the date, physics idea, capital, language, famous person, sport, element and more. New puzzles every day." ld={jsonLd} />

<main class="min-h-screen py-12 px-5">
  <div class="max-w-4xl mx-auto">

    <!-- Masthead -->
    <header class="masthead">
      <p class="eyebrow">Daily Puzzles</p>
      <h1 class="wordmark">daily<span class="wordmark-accent">-le</span></h1>
      <p class="lede">Twelve free puzzles. A new one every day.</p>
      <div class="today">
        <p><strong>Day {dayNumber}</strong> · {playedCount === games.length ? `All ${games.length} played. See you tomorrow!` : `${playedCount} of ${games.length} played today`}</p>
        <div class="track" aria-hidden="true">
          {#each games as g}<i class={results[g.id] ?? ''}></i>{/each}
        </div>
        <button class="share-day" class:off={playedCount === 0} on:click={shareDay} disabled={playedCount === 0}>{copied ? 'Copied' : 'Share your day'}</button>
      </div>
      <div class="friends">
        {#each groups.slice(0, 3) as g}
          <a href="/groups/{g.id}"><strong>{g.name}</strong> {standingLine(g)} →</a>
        {:else}
          <a href="/groups"><strong>Play with friends</strong> See who wins each day →</a>
        {/each}
      </div>
    </header>

    <!-- Game index -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {#each games as game}
        <GameCard {...game} state={results[game.id] ?? ''} streak={gameStreaks[game.id] ?? 0} />
      {/each}
    </div>

    <!-- About the collection -->
    <section class="intro">
      <h2>What is daily-le?</h2>
      <p>
        daily-le is a free collection of twelve daily -le games: short puzzles in the spirit of Wordle, each
        about a different subject. Every game resets at midnight UTC,
        and every player in the world gets the same puzzle on the same day, so you can compare results
        with friends without spoiling anything. Most games take one to three minutes. There are no
        accounts and nothing to install: your streaks are saved in your own browser.
      </p>
      <p>
        The games cover a deliberately wide range. <a href="/more-or-less">More or Less</a> asks ten strange
        questions, such as whether a cloud outweighs a jumbo jet. <a href="/whodunit">Whodunit</a> asks you to name a
        famous person from first-person clues about their life. <a href="/physicsle">Physicsle</a> describes a
        physics phenomenon, from the Doppler effect to precession, one clue at a time.
        <a href="/datele">Datele</a> gives you a historical event and asks for the month and year.
        <a href="/languagle">Languagle</a> shows a sentence in a mystery language. <a href="/sportle">Sportle</a>
        describes a sport, often one you have never played. Geography fans get
        <a href="/capitdle">Capitdle</a>, <a href="/statele">Statele</a>, and <a href="/distantle">Distantle</a>,
        chemistry gets <a href="/elemently">Elemently</a>, and two pure timing tests,
        <a href="/reaction">Reactionle</a> and <a href="/blindtap">Blindtap</a>, check how well you can feel five seconds.
      </p>
      <p>
        Every clue-based puzzle is written to teach you something even if you miss it. When a day ends, its
        answer and full set of clues move to the <a href="/archive">puzzle archive</a>, which keeps the last
        30 days of every game, and you can go back and play the ones you missed. New to a game? Each one has a <a href="/how-to-play">how-to-play guide</a> with
        strategy tips, and our <a href="/articles">articles</a> tell the stories behind the puzzles.
      </p>
    </section>

    <!-- Articles -->
    <section class="intro">
      <h2>From the articles</h2>
      <ul class="reads">
        {#each data.reads as a}
          <li><a href={`/articles/${a.slug}`}>{a.title}</a><span>{a.description}</span></li>
        {/each}
{#each data.references as r}
          <li><a href={r.href}>{r.title}</a><span>{r.description}</span></li>
        {/each}
      </ul>
    </section>

    <!-- Sister sites -->
    <section class="sisters">
      <p class="section-label">More daily games</p>
      <div class="sister-links">
        <a href="https://popdle.com" target="_blank" rel="noopener" class="card sister-link"><Scene id="popdle" p={0.8} live={false} /><span>Popdle ↗<small>Guess the population of a country</small></span></a>
        <a href="https://playquotedle.com" target="_blank" rel="noopener" class="card sister-link"><Scene id="quotedle" p={0} live={false} /><span>Quotedle ↗<small>Finish a famous quote</small></span></a>
      </div>
    </section>

    <footer class="site-foot">
      <div class="foot-links">
        <a href="/about">About</a>
        <a href="/how-to-play">Guides</a>
        <a href="/archive">Archive</a>
        <a href="/articles">Articles</a>
        <a href="/faq">FAQ</a>
        <a href="/contact">Contact</a>
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
      </div>
      <p>Looking for more? Browse a directory of daily games at <a href="https://listdle.com" target="_blank" rel="noopener" class="foot-inline">Listdle</a>.</p>
      <p>Resets daily at midnight UTC · © {new Date().getFullYear()} daily-le</p>
    </footer>
  </div>
</main>

<style>
  .masthead {
    text-align: center;
    padding-bottom: 2rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--rule);
  }
  .eyebrow {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 0.6rem;
  }
  .wordmark {
    font-family: 'Fraunces', Georgia, serif;
    font-size: clamp(2.8rem, 9vw, 4.2rem);
    font-weight: 600;
    line-height: 1;
    color: var(--ink);
    margin: 0;
  }
  .wordmark-accent { color: var(--accent); }
  .lede {
    font-size: 1rem;
    color: var(--ink-soft);
    margin-top: 0.7rem;
  }
  .today { margin: 1.2rem auto 0; max-width: 26rem; font-size: 0.92rem; color: var(--ink-soft); }
  .today strong { color: var(--ink); }
  .track { display: flex; gap: 4px; margin: 0.6rem 0 0.7rem; }
  .track i { flex: 1; height: 9px; border-radius: 99px; background: #e4ddcd; transition: background 0.5s; }
  .track .won { background: #5b9169; }
  .track .lost { background: #d98f78; }
  .share-day { color: var(--accent); font-weight: 600; font-size: 0.88rem; background: none; border: 0; cursor: pointer; padding: 0.3rem 0.6rem; }
  .share-day.off { visibility: hidden; }

  .friends { display: flex; flex-direction: column; align-items: center; gap: 0.4rem; margin-top: 0.4rem; }
  .friends a { max-width: 100%; padding: 0.55rem 1.1rem; border-radius: 99px; background: var(--accent-tint); color: var(--accent-deep); font-size: 0.9rem; overflow-wrap: anywhere; }
  .friends a:hover { background: #dbe6ec; }

  .sisters {
    margin-top: 3rem;
    padding-top: 2rem;
    border-top: 1px solid var(--rule);
    text-align: center;
  }
  .section-label {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 1rem;
  }
  .sister-links { display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 1rem; max-width: 38rem; margin: 0 auto; }
  .sister-link { overflow: hidden; border-radius: 12px; text-decoration: none; color: var(--ink); font-weight: 600; transition: transform 0.18s, box-shadow 0.18s; }
  .sister-link:hover { transform: translateY(-3px); box-shadow: 0 10px 24px rgba(33, 48, 58, 0.13); }
  .sister-link :global(.scene) { border: 0; border-radius: 0; }
  .sister-link span { display: block; padding: 0.7rem 1rem 0.8rem; }
  .sister-link small { display: block; font-weight: 400; color: var(--ink-soft); font-size: 0.85rem; }

  .intro {
    margin-top: 3rem;
    padding-top: 2rem;
    border-top: 1px solid var(--rule);
    color: var(--ink-soft);
    line-height: 1.7;
    font-size: 0.98rem;
  }
  .intro h2 { font-size: 1.5rem; color: var(--ink); margin-bottom: 0.8rem; }
  .intro p { margin-bottom: 0.9rem; }
  .intro a { color: var(--accent); text-decoration: underline; text-underline-offset: 2px; }

  .reads { list-style: none; padding: 0; margin: 0; }
  .reads li { padding: 0.8rem 0; border-top: 1px solid var(--rule); }
  .reads li:first-child { border-top: 0; padding-top: 0; }
  .reads a { font-weight: 600; }
  .reads span { display: block; font-size: 0.9rem; margin-top: 0.15rem; }

  .site-foot {
    margin-top: 2.5rem;
    text-align: center;
    font-size: 0.78rem;
    color: var(--muted);
  }
  .foot-links {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1.1rem;
    margin-bottom: 0.7rem;
  }
  .foot-links a, .foot-inline {
    color: var(--ink-soft);
    text-decoration: none;
  }
  .foot-links a:hover, .foot-inline:hover { color: var(--accent); }
  .foot-inline { text-decoration: underline; }
  .site-foot p { margin: 0.3rem 0; }
</style>
