<script>
  import Reference from '$lib/components/Reference.svelte'
  import { physicsGroups } from '$lib/data/physics-notes.js'

  const total = physicsGroups.reduce((n, g) => n + Object.keys(g.notes).length, 0)
</script>

<Reference
  groups={physicsGroups}
  title="Physics in Plain Language"
  path="/physics"
  metaTitle="Physics in Plain Language: {total} Phenomena Explained"
  description="Short, plain explanations of {total} physics phenomena, from friction and rainbows to dark energy. A reference for Physicsle players and anyone curious."
  game={{ name: 'Physicsle', route: '/physicsle' }}
>
  These are the {total} answers that can come up in <a href="/physicsle" class="underline">Physicsle</a>, each
  explained in one paragraph with no equations to work through. Reading them will not spoil today's puzzle,
  since any of them could be next. A few appear under two names because the game accepts both.
</Reference>
