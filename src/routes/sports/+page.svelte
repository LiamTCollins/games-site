<script>
  import Reference from '$lib/components/Reference.svelte'
  import { sportGroups } from '$lib/data/sport-notes.js'

  const total = sportGroups.reduce((n, g) => n + Object.keys(g.notes).length, 0)
</script>

<Reference
  groups={sportGroups}
  title="Every Sport in Sportle, Explained"
  path="/sports"
  metaTitle="{total} Sports Explained: Rules, Origins, and Oddities"
  description="How {total} sports work and where they came from, in a paragraph each. Soccer, sumo, sepak takraw, hornussen, chess boxing, and many you have never seen."
  game={{ name: 'Sportle', route: '/sportle' }}
>
  <a href="/sportle" class="underline">Sportle</a> can pick any of these {total} sports. Some fill stadiums.
  Others are played in a handful of villages once a year. Here is how each one works, where it came from,
  and the detail that makes it easy to remember.
</Reference>
