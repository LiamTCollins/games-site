<script>
  import { onMount } from 'svelte'
  import { goto } from '$app/navigation'
  import { page } from '$app/stores'
  import Seo from '$lib/components/Seo.svelte'
  import { games } from '$lib/data/games.js'
  import { sendText } from '$lib/shared/share.js'
  import { groupUrl, inviteText, joinGroup, leaveGroup, loadBoard, myToken, removeMember, setToken, syncGroups, validToken } from '$lib/utils/groups.js'

  export let data
  let board = null
  let problem = ''
  let nick = ''
  let busy = false
  let error = ''
  let view = 'today'
  let note = ''
  let ask = ''        // 'leave', a member's id, or ''
  let handed = null   // a key brought from another device
  const fresh = $page.url.searchParams.has('new')
  const timing = id => id === 'reaction' || id === 'blindtap'
  const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

  onMount(() => {
    const m = /^#me=(.+)$/.exec(location.hash)
    if (m) {
      // Take the key out of the address bar, so it is not copied or bookmarked by mistake.
      history.replaceState(history.state, '', location.pathname)
      if (validToken(m[1]) && m[1] !== myToken()) handed = m[1]
    }
    refresh()
    const seen = () => { if (document.visibilityState === 'visible') refresh() }
    document.addEventListener('visibilitychange', seen)
    return () => document.removeEventListener('visibilitychange', seen)
  })

  async function refresh() {
    try {
      if (myToken()) await syncGroups()
      board = await loadBoard(data.id)
      problem = ''
    } catch (e) { if (!board) problem = e.message }
  }

  async function attempt(work) {
    busy = true
    error = ''
    try { await work() } catch (e) { error = e.message }
    busy = false
  }
  const join = () => attempt(async () => { board = await joinGroup(data.id, nick) })
  const leave = () => attempt(async () => { await leaveGroup(data.id); await goto('/groups') })
  const remove = id => attempt(async () => { board = await removeMember(data.id, id); ask = '' })
  const takeOver = () => { setToken(handed); handed = null; refresh() }

  function flash(text) { note = text; setTimeout(() => (note = ''), 2500) }
  async function invite() { if (await sendText(inviteText(board.name, data.id)) === 'copied') flash('Invite copied. Paste it in your group chat.') }
  async function copyDevice() {
    try { await navigator.clipboard.writeText(`${groupUrl(data.id)}#me=${myToken()}`); flash('Copied. Open it on your other device, and do not share it.') } catch { flash('Your browser did not allow copying.') }
  }

  // Equal points share a place.
  $: score = p => view === 'today' ? p.today : p.week
  $: rows = board ? [...board.people].sort((a, b) => score(b) - score(a) || a.nick.localeCompare(b.nick)).map((p, _, all) => ({ ...p, rank: score(p) ? 1 + all.filter(o => score(o) > score(p)).length : null })) : []
  const gameLine = (id, b) => id === 'more-or-less' ? (b === 9 ? '2 or fewer right' : `${11 - b} right`) : timing(id) ? (b === 8 ? 'over 1 s off' : `within ${[25, 50, 100, 200, 400, 700, 1000][b - 1]} ms`) : b === 9 ? 'missed' : `in ${b}`
  const cell = (id, b) => b === undefined ? '' : b === 9 || (timing(id) && b > 5) ? 'lost' : 'won'
</script>

<Seo path="/groups/{data.id}" title={data.name ? `Join ${data.name} on daily-le` : 'Group | daily-le.com'} description="Quick daily puzzles with a leaderboard for your group. Pick a nickname and play. No account needed." noindex />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-lg mx-auto">
    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
      <a href="/groups" class="back-btn">All groups</a>
    </div>

    {#if handed}
      <div class="box">
        <p>Use this device with the group membership from your other device?{myToken() ? ' It replaces the one on this device.' : ''}</p>
        <div class="two"><button class="btn go" on:click={takeOver}>Yes, it is me</button><button class="btn btn-ghost" on:click={() => (handed = null)}>No</button></div>
      </div>
    {/if}

    {#if problem || (!data.name && !board)}
      <h1>{data.name ?? 'Group not found'}</h1>
      <p class="lead">{problem || 'Loading…'}</p>
      <p class="lead"><a class="link" href="/groups">Start a new group</a></p>
    {:else}
      <h1>{board?.name ?? data.name}</h1>
      <p class="lead">
        {#if !board}Loading…{:else}{board.people.length} {board.people.length === 1 ? 'player' : 'players'}{#if board.streak}{' · '}🔥 {board.streak}-day group streak{/if}{/if}
      </p>

      {#if board && !board.member}
        <form class="box" on:submit|preventDefault={join}>
          <label for="nick">Pick a nickname to join</label>
          <div class="two">
            <input id="nick" class="input-field" bind:value={nick} maxlength="20" required autocomplete="off" />
            <button class="btn go" disabled={busy}>Join</button>
          </div>
          {#if error}<p class="err" role="alert">{error}</p>{/if}
          <p class="hint">Your results from the daily games then show up here. Anyone with the link can see them, so do not use your full name.</p>
        </form>
      {:else if board}
        <div class="two top">
          <button class="btn go" on:click={invite}>Invite friends</button>
          <a class="btn btn-ghost" href="/">Play today's games</a>
        </div>
        {#if fresh && board.people.length === 1}<p class="hint mid">Your group is ready. Send the invite to your group chat to get people in.</p>{/if}
      {/if}
      <p class="note" role="status">{note}</p>

      {#if board}
        {#if board.lastWinners.length}<p class="crown">👑 Last week's winner: <strong>{board.lastWinners.join(' and ')}</strong></p>{/if}
        <div class="tabs" role="group" aria-label="Which board">
          <button aria-pressed={view === 'today'} on:click={() => (view = 'today')}>Today</button>
          <button aria-pressed={view === 'week'} on:click={() => (view = 'week')}>This week</button>
        </div>
        <ol>
          {#each rows as p (p.id)}
            <li class:you={p.you}>
              <details>
                <summary>
                  <span class="rank">{p.rank ?? '–'}</span>
                  <span class="who"><strong>{p.nick}</strong>{#if p.you}<em>you</em>{/if}
                    {#if view === 'today'}
                      <span class="strip" aria-hidden="true">{#each games as g}<i class={cell(g.id, p.games[g.id])}></i>{/each}</span>
                    {:else}
                      <span class="strip" aria-hidden="true">{#each p.days as d, i}<i class={d ? 'won' : i > board.weekday ? 'later' : ''}></i>{/each}</span>
                    {/if}
                  </span>
                  <span class="pts">{score(p)}<small>pts</small></span>
                </summary>
                <div class="more">
                  {#if view === 'today'}
                    {#each games.filter(g => p.games[g.id]) as g}<span>{g.name} <b>{gameLine(g.id, p.games[g.id])}</b></span>{:else}<span>Nothing played yet today.</span>{/each}
                  {:else}
                    {#each p.days as d, i}<span>{WEEK[i]} <b>{i > board.weekday ? '–' : d}</b></span>{/each}
                  {/if}
                  {#if board.runs && !p.you}
                    {#if ask === p.id}<span>Remove {p.nick}? <button class="link red" disabled={busy} on:click={() => remove(p.id)}>Remove</button> <button class="link" on:click={() => (ask = '')}>Keep</button></span>
                    {:else}<button class="link" on:click={() => (ask = p.id)}>Remove from group</button>{/if}
                  {/if}
                </div>
              </details>
            </li>
          {/each}
        </ol>
        <p class="hint mid">Tap a name for details. <a class="link" href="/groups">How points work</a></p>

        {#if board.member}
          <div class="foot">
            <button class="link" on:click={copyDevice}>Use on another device</button>
            {#if ask === 'leave'}
              <span>Leave this group? <button class="link red" disabled={busy} on:click={leave}>Leave</button> <button class="link" on:click={() => (ask = '')}>Stay</button></span>
            {:else}<button class="link" on:click={() => (ask = 'leave')}>Leave group</button>{/if}
          </div>
          {#if error}<p class="err" role="alert">{error}</p>{/if}
        {/if}
      {/if}
    {/if}
  </div>
</main>

<style>
  h1 { font-size: 1.9rem; text-align: center; overflow-wrap: anywhere; }
  .lead { text-align: center; color: var(--ink-soft); margin: 0.35rem 0 1.25rem; }
  .box { background: var(--accent-tint); border-radius: 12px; padding: 1rem; margin-bottom: 1.25rem; }
  .box p { font-size: 0.92rem; }
  label { display: block; font-weight: 600; margin-bottom: 0.4rem; }
  .two { display: flex; gap: 0.5rem; margin-top: 0.5rem; }
  .two .btn { flex: 1; padding: 0.75rem 0.9rem; }
  .two .input-field { flex: 2; min-width: 0; }
  .go { background: var(--accent); color: var(--paper); }
  .go:not(:disabled):hover { background: var(--accent-deep); }
  .hint { font-size: 0.82rem; color: var(--ink-soft); margin-top: 0.6rem; }
  .mid { text-align: center; }
  .note { min-height: 1.4rem; text-align: center; font-size: 0.86rem; font-weight: 600; color: #2f6b46; margin: 0.4rem 0; }
  .err { color: #9c3b28; font-weight: 600; font-size: 0.9rem; margin-top: 0.6rem; }
  .crown { text-align: center; margin-bottom: 0.9rem; overflow-wrap: anywhere; }
  .tabs { display: flex; background: #ece6d8; border-radius: 99px; padding: 3px; margin-bottom: 0.9rem; }
  .tabs button { flex: 1; border: 0; background: none; border-radius: 99px; padding: 0.5rem; font-weight: 600; font-size: 0.9rem; color: var(--ink-soft); cursor: pointer; }
  .tabs [aria-pressed='true'] { background: var(--paper-raised); color: var(--ink); box-shadow: 0 1px 3px rgba(33, 48, 58, 0.18); }
  ol { display: grid; gap: 0.5rem; list-style: none; padding: 0; }
  li { background: var(--paper-raised); border: 1px solid var(--rule); border-radius: 10px; }
  li.you { border-color: var(--accent); box-shadow: inset 3px 0 0 var(--accent); }
  summary { display: flex; align-items: center; gap: 0.8rem; padding: 0.75rem 0.95rem; cursor: pointer; list-style: none; }
  summary::-webkit-details-marker { display: none; }
  .rank { width: 1.5rem; text-align: center; font-family: 'Fraunces', Georgia, serif; font-size: 1.25rem; font-weight: 700; color: var(--accent); }
  .who { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .who em { font-style: normal; margin-left: 0.4rem; font-size: 0.78rem; color: var(--ink-soft); }
  .strip { display: flex; gap: 3px; margin-top: 0.4rem; max-width: 13rem; }
  .strip i { flex: 1; height: 7px; border-radius: 99px; background: #e4ddcd; }
  .strip .won { background: #5b9169; }
  .strip .lost { background: #d98f78; }
  .strip .later { background: #f1ecdf; }
  .pts { font-weight: 700; font-size: 1.15rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .pts small { margin-left: 0.2rem; font-weight: 500; font-size: 0.75rem; color: var(--ink-soft); }
  .more { display: flex; flex-wrap: wrap; gap: 0.35rem 1rem; padding: 0.2rem 0.95rem 0.85rem 3.25rem; font-size: 0.86rem; color: var(--ink-soft); }
  .more b { color: var(--ink); }
  .link { background: none; border: 0; padding: 0; color: var(--accent); font-weight: 600; font-size: inherit; cursor: pointer; }
  .red { color: #9c3b28; }
  .foot { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.6rem 1.6rem; margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--rule); font-size: 0.88rem; }
</style>
