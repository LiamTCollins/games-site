<script>
  import Seo from '$lib/components/Seo.svelte'
</script>

<Seo path="/privacy" title="Privacy Policy | daily-le.com" description="How daily-le.com handles your data, cookies, and advertising, including Google AdSense and consent choices." crumbs={[['Privacy', '/privacy']]} />

<main class="min-h-screen py-10 px-4">
  <div class="max-w-2xl mx-auto">
    <div class="page-header justify-between">
      <a href="/" class="back-btn">← Hub</a>
    </div>

    <h1 class="text-3xl font-bold text-white mb-2">Privacy Policy</h1>
    <p class="text-sm text-slate-500 mb-6">Last updated: December 31, 2026</p>

    <div class="space-y-4 text-slate-300 leading-relaxed text-sm">
      <p>This Privacy Policy explains how daily-le.com ("we", "us", or "the site") handles information when you visit the site and play its games.</p>

      <h2 class="text-lg font-semibold text-white pt-3">Information we collect</h2>
      <p>You do not need an account to play, and we never ask for your real name, email address, or any other contact details.</p>
      <p>Your game progress, results, and streaks are stored locally in your own browser using local storage. You can erase it at any time by clearing this site's data in your browser settings.</p>
      <p>When you finish a daily puzzle, the site sends us one anonymous result: which game it was, the puzzle number, and how many guesses you used (or how close you were, in the timing games). We add it to a running count so that we can show how players did overall. The result is not linked to you: we do not store a name, an identifier, an IP address, or a time with it. Because of that, we cannot look up or delete a single player's result.</p>

      <h2 class="text-lg font-semibold text-white pt-3">Friend groups</h2>
      <p>Groups are optional. If you start or join one, we store the group's name, the nickname you pick, when you joined, and your results in the daily games: the game, the puzzle number, and how many guesses you used or how close you were. Anyone who has the group's link can see its name, the nicknames, and those results, so please do not use your full name.</p>
      <p>Your browser keeps a random private key that proves which nickname is yours. We store only a scrambled (hashed) form of it. We do not store your IP address or any contact details with a group.</p>
      <p>Results in groups are kept for about 30 days. When you leave a group, your nickname is deleted from it, and when you are in no group, your results are deleted too. You can leave from the group's page. If you cleared your browser and can no longer do that, ask the person who started the group to remove you, or email us with the group's link.</p>

      <h2 class="text-lg font-semibold text-white pt-3">Suggestions</h2>
      <p>If you send something through the suggestion box, we store what you wrote, which game you were on, and when. We do not store who sent it, so please leave out names, email addresses, and other personal details. Suggestions are deleted after a year at the latest.</p>

      <h2 class="text-lg font-semibold text-white pt-3">Advertising and cookies</h2>
      <p>We use Google AdSense to show ads. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.</p>
      <p>Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet. You can learn more in <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener" class="text-indigo-400 hover:underline">How Google uses information from sites or apps that use its services</a>.</p>
      <p>You may opt out of personalized advertising by visiting <a href="https://adssettings.google.com" target="_blank" rel="noopener" class="text-indigo-400 hover:underline">Google Ads Settings</a>. You can also opt out of some third-party vendors' use of cookies for personalized advertising at <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener" class="text-indigo-400 hover:underline">www.aboutads.info/choices</a> or, in Europe, <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener" class="text-indigo-400 hover:underline">www.youronlinechoices.eu</a>.</p>

      <h2 class="text-lg font-semibold text-white pt-3">Consent for visitors in the EEA, UK, and Switzerland</h2>
      <p>If you visit from the European Economic Area, the United Kingdom, or Switzerland, you will be shown a consent message from Google's certified consent management platform before any personalized ads are shown. You can accept, decline, or choose specific purposes, and you can change your choice at any time using the privacy settings link that the message provides.</p>

      <h2 class="text-lg font-semibold text-white pt-3">Analytics</h2>
      <p>We use Cloudflare Web Analytics to understand aggregate traffic, such as how many people visit each game. It does not use cookies and does not track you across other websites.</p>

      <h2 class="text-lg font-semibold text-white pt-3">Your rights</h2>
      <p>Depending on where you live, you may have the right to access, correct, or delete personal data, and to object to or restrict certain processing. Outside of friend groups, we do not hold personal data about players ourselves, so most other requests are best handled through the advertising choices above. You can still contact us with any privacy question.</p>

      <h2 class="text-lg font-semibold text-white pt-3">Children's privacy</h2>
      <p>The site is intended for a general audience. It is not directed at children under 13, and we do not knowingly collect personal information from children.</p>

      <h2 class="text-lg font-semibold text-white pt-3">Changes to this policy</h2>
      <p>We may update this policy from time to time. Changes will be posted on this page with a new "last updated" date.</p>

      <h2 class="text-lg font-semibold text-white pt-3">Contact</h2>
      <p>Questions about this policy can be sent to <a href="mailto:contact@daily-le.com" class="text-indigo-400 hover:underline">contact@daily-le.com</a>.</p>
    </div>
  </div>
</main>
