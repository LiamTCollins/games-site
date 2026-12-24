<script>
  import '$lib/shared/scenes.css'
  import { sceneSVG } from '$lib/shared/scenes.js'
  export let id
  export let p = 0          // 0 to 1: how far through the game
  export let state = ''     // '', 'run', 'won' or 'lost'
  export let live = true
</script>

<div class="scene {state}" class:live style="--p:{Math.min(1, Math.max(0, p))}">{@html sceneSVG(id)}</div>
