<script>
  import Reference from '$lib/components/Reference.svelte'
  import { languageGroups } from '$lib/data/language-notes.js'

  const total = languageGroups.reduce((n, g) => n + Object.keys(g.notes).length, 0)
</script>

<Reference
  groups={languageGroups}
  title="How to Recognize 80 Languages"
  path="/languages"
  metaTitle="How to Recognize {total} Languages by Sight"
  description="The letters, accents, and small words that give away {total} written languages, from Afrikaans to Zulu, with a fact worth knowing about each one."
  game={{ name: 'Languagle', route: '/languagle' }}
>
  You can often name a language without understanding a word of it. For each of the {total} answers in
  <a href="/languagle" class="underline">Languagle</a>, this page gives the letters and small words to look for,
  and something worth knowing. For a quicker overview, start with
  <a href="/articles/how-to-recognize-a-language" class="underline">how to recognize a language you cannot read</a>.
</Reference>
