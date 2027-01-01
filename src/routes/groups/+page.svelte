<script>
  import { onMount } from 'svelte'
  import { goto } from '$app/navigation'
  import Seo from '$lib/components/Seo.svelte'
  import Scene from '$lib/components/Scene.svelte'
  import { createGroup, myToken, syncGroups, standingLine } from '$lib/utils/groups.js'

  let groups = []
  let failed = false
  let name = ''
  let nick = ''
  let busy = false
  let error = ''

  onMount(async () => {
    if (!myToken()) return
    const got = await syncGroups()
    if (got) groups = got
    else failed = true
  })

  async function create() {
    busy = true
    error = ''
    try {
      const { id } = await createGroup(name, nick)
      await goto(`/groups/${id}?new=1`)
    } catch (e) { error = e.message }
    busy = false
  }
</script>

<Seo path="/groups" title="Play Daily Puzzles With Friends: Group Leaderboards | daily-le" description="Start a free group, send one link to your friends, and see who wins the daily puzzles each day and each week. No account needed." crumbs={[['Groups', '/groups']]} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-lg mx-auto">
    <div class="page-header"><a href="/" class="back-btn">← Hub</a></div>
    <div class="mb-5"><Scene id="sportle" p={1} state="won" /></div>
    <h1>Play with friends</h1>
    <p class="lead">Start a group, send one link, and see who wins each day. No account needed.</p>

    {#if groups.length}
      <h2>Your groups</h2>
      <div class="mine">
        {#each groups as g}
          <a class="card" href="/groups/{g.id}"><strong>{g.name}</strong><span>{standingLine(g)} →</span></a>
        {/each}
      </div>
    {:else if failed}
      <p class="err" role="status">Your groups could not be loaded. Please try again in a moment.</p>
    {/if}

    <h2>{groups.length ? 'Start another group' : 'Start a group'}</h2>
    <form class="card" on:submit|preventDefault={create}>
      <label for="gname">Group name</label>
      <input id="gname" class="input-field" bind:value={name} maxlength="30" required autocomplete="off" placeholder="Thursday Trivia" />
      <label for="gnick">Your nickname</label>
      <input id="gnick" class="input-field" bind:value={nick} maxlength="20" required autocomplete="off" />
      <p class="hint">Anyone with the group's link can see nicknames and scores, so do not use your full name.</p>
      {#if error}<p class="err" role="alert">{error}</p>{/if}
      <button class="btn go" disabled={busy}>{busy ? 'Creating…' : 'Create group'}</button>
    </form>

    <h2>How it works</h2>
    <ul>
      <li>Play any of the <a href="/">twelve daily games</a> as usual. Your results show up in your groups by themselves.</li>
      <li>Solving on the first guess or clue is worth 10 points, and each extra one takes a point off. A miss still gets 1 point for playing.</li>
      <li>In the two timing games, you get 10 points for being within 25 milliseconds, and fewer the further off you are. In More or Less, each right answer is a point.</li>
      <li>There is a board for today and one for the week. The week starts on Monday, and last week's winner stays on show.</li>
      <li>On every day that at least two of you play, the group's streak grows.</li>
      <li>Boards never show answers, so it is safe to look before you play.</li>
    </ul>
  </div>
</main>

<style>
  h1 { font-size: 1.9rem; text-align: center; }
  h2 { font-size: 1.25rem; margin: 2rem 0 0.75rem; }
  .lead { text-align: center; color: var(--ink-soft); margin-top: 0.35rem; }
  .mine { display: grid; gap: 0.6rem; }
  .mine a { padding: 0.85rem 1rem; }
  .mine a:hover { border-color: var(--accent); }
  .mine strong { display: block; overflow-wrap: anywhere; }
  .mine span { font-size: 0.88rem; color: var(--ink-soft); }
  form { padding: 1.1rem; }
  label { display: block; font-weight: 600; font-size: 0.9rem; margin: 0.8rem 0 0.3rem; }
  label:first-child { margin-top: 0; }
  .hint { font-size: 0.82rem; color: var(--ink-soft); margin: 0.5rem 0 0.9rem; }
  .err { color: #9c3b28; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.8rem; }
  .go { width: 100%; background: var(--accent); color: var(--paper); padding: 0.8rem; }
  ul { list-style: disc; padding-left: 1.2rem; display: grid; gap: 0.5rem; color: var(--ink-soft); font-size: 0.95rem; }
  ul a { color: var(--accent); font-weight: 600; }
</style>
