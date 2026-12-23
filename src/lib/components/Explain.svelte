<script>
  // The answer explained, shown when a game ends. Text comes from +layout.server.js.
  import { page } from '$app/stores'
  export let title
</script>

{#if $page.data.extras?.explain}
  <div class="card p-4 mt-4">
    <h2 class="text-lg font-semibold text-white">{title}</h2>
    <p class="text-slate-300 text-sm leading-relaxed mt-1">{$page.data.extras.explain}</p>
  </div>
{/if}
