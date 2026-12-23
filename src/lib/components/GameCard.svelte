<script>
  import Scene from './Scene.svelte'
  export let id
  export let name
  export let description
  export let route
  export let state = ''   // '', 'won' or 'lost'
  export let streak = 0
</script>

<a href={route} class="card game" class:done={state}>
  <Scene {id} p={state ? 1 : 0.5} {state} live={false} />
  <div class="body">
    <h2>{name}</h2>
    <p>{description}</p>
    <div class="foot">
      <span class="play">{state === 'won' ? 'Solved ✓' : state === 'lost' ? 'Played' : 'Play'}{#if !state}<span class="arrow">→</span>{/if}</span>
      {#if streak > 0}<span class="streak">{streak}-day streak</span>{/if}
    </div>
  </div>
</a>

<style>
  .game { display: flex; flex-direction: column; overflow: hidden; border-radius: 12px; text-decoration: none; transition: transform 0.18s, box-shadow 0.18s; }
  .game:hover { transform: translateY(-3px); box-shadow: 0 10px 24px rgba(33, 48, 58, 0.13); }
  .game :global(.scene) { border: 0; border-radius: 0; }
  .body { display: flex; flex-direction: column; flex: 1; padding: 0.85rem 1rem 0.9rem; }
  h2 { font-size: 1.35rem; line-height: 1.1; color: var(--ink); margin: 0 0 0.25rem; }
  p { flex: 1; font-size: 0.88rem; line-height: 1.4; color: var(--ink-soft); margin: 0 0 0.8rem; }
  .foot { display: flex; justify-content: space-between; align-items: center; font-size: 0.86rem; font-weight: 600; }
  .play { color: var(--accent); }
  .done .play { color: #3f7350; }
  .streak { color: #8a5f0c; background: #faedcf; border-radius: 99px; padding: 0.12rem 0.6rem; font-size: 0.76rem; }
  .arrow { display: inline-block; margin-left: 0.3rem; transition: transform 0.18s; }
  .game:hover .arrow { transform: translateX(4px); }
</style>
