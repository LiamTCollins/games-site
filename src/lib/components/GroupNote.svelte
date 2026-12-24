<script>
  // At the end of a game: where you now stand in your groups, or a nudge to start one.
  import { onMount } from 'svelte'
  import { myToken, syncGroups, standingLine } from '$lib/utils/groups.js'
  export let gameId
  export let play
  export let bucket

  let groups = null   // null until known
  let has = true
  onMount(async () => {
    has = Boolean(myToken())
    if (!has) return
    groups = await syncGroups({ game: gameId, day: play.number, bucket })
    if (groups?.length === 0) has = false
  })
</script>

<div class="gn">
  {#if !has}
    <a href="/groups"><strong>Play against your friends</strong><span>Start a group and see who wins each day →</span></a>
  {:else if groups?.length}
    {#each groups.slice(0, 3) as g}
      <a href="/groups/{g.id}"><strong>{g.name}</strong><span>{standingLine(g)} →</span></a>
    {/each}
  {:else}
    <a href="/groups"><strong>Your groups</strong><span>See how everyone did →</span></a>
  {/if}
</div>

<style>
  .gn { display: grid; gap: 0.4rem; margin-top: 1rem; }
  .gn a { display: block; padding: 0.6rem 0.9rem; border-radius: 8px; background: var(--accent-tint); color: var(--accent-deep); text-align: left; font-size: 0.88rem; line-height: 1.35; }
  .gn a:hover { background: #dbe6ec; }
  .gn strong { display: block; overflow-wrap: anywhere; }
</style>
