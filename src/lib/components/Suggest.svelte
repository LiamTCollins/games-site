<script>
  import { onMount } from 'svelte'
  import '$lib/shared/panel.css'
  import { suggestHTML, wireSuggest } from '$lib/shared/suggest.js'
  export let game
  let root
  onMount(() => wireSuggest(root, game, '/api/suggest'))
</script>

<div bind:this={root}>{@html suggestHTML}</div>
