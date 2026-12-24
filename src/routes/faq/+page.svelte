<script>
  import Seo from '$lib/components/Seo.svelte'
  const faqs = [
    { q: 'What is daily-le.com?', a: 'daily-le.com is a free collection of daily puzzle games covering reflexes, history, geography, science, sports, and language. Each game refreshes once per day with a brand-new challenge.' },
    { q: 'How often do the puzzles change?', a: 'Every game resets at midnight UTC. A new puzzle appears each day, and everyone in the world gets the same puzzle on the same day, so you can compare results fairly with friends.' },
    { q: 'Do I need an account to play?', a: 'No. There are no accounts, logins, or sign-ups. You can start playing any game immediately.' },
    { q: 'Where is my progress saved?', a: 'Your daily results and streaks are stored privately in your own browser using local storage. Unless you join a friend group, the only thing we receive is an anonymous count of how many guesses each finished puzzle took. If you clear your browser data or switch devices, your history will not carry over.' },
    { q: 'Can I play puzzles I missed?', a: 'Yes, in every game except the two timing games. Open the archive page for a game and pick any of the last 30 days, or use the random past puzzle button after you finish a game. Past puzzles are saved separately and do not change your streak.' },
    { q: 'How is the comparison with other players worked out?', a: 'When you finish a daily puzzle, your number of guesses is added to an anonymous count. The results screen shows the share of players who needed more guesses than you or did not solve it. It uses today\'s players once at least 20 have finished, and all past games of that type before then. We never show made-up numbers.' },
    { q: 'How do streaks work?', a: 'Each game tracks a streak: the number of consecutive days you have played and won. Miss a day, or fail a puzzle, and the streak resets. Streaks are a fun way to build a daily habit.' },
    { q: 'Why can I only enter certain answers?', a: 'Games with a text box use an autocomplete list of valid answers. If what you type does not appear in the list, it is not a recognised answer. This prevents typos and spelling from costing you a guess.' },
    { q: 'Is daily-le.com free?', a: 'Yes, completely free. The site may display advertising to cover hosting costs, but all games are free to play with no paywalls.' },
    { q: 'How can I share my results?', a: 'After finishing a game, press Challenge a friend. It shares a row of colored squares that does not give the answer away, plus a link to the same puzzle that shows your friend the score to beat. You can also save your result as a picture.' },
    { q: 'Can I play against my friends?', a: 'Yes. Start a group on the Groups page and send the link to your friends. Everyone picks a nickname, and the group shows who is ahead today and this week. You do not need an account.' },
    { q: 'How do I suggest a new game or report a bug?', a: 'We welcome feedback and ideas. You can reach us at contact@daily-le.com.' }
  ]

  const jsonLd = {
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  }
</script>

<Seo path="/faq" title="FAQ: Frequently Asked Questions | daily-le.com" description="How the daily puzzles on daily-le.com work: when they reset, where progress is saved, how streaks and comparisons are worked out, and more." crumbs={[['FAQ', '/faq']]} ld={jsonLd} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-2xl mx-auto">
    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
    </div>

    <h1 class="text-3xl font-bold text-white mb-8">Frequently Asked Questions</h1>

    <div class="space-y-6">
      {#each faqs as faq}
        <section>
          <h2 class="text-lg font-semibold text-white mb-1.5">{faq.q}</h2>
          <p class="text-slate-300 leading-relaxed text-sm">{faq.a}</p>
        </section>
      {/each}
    </div>
  </div>
</main>
