// The suggestion box under every game, on all three sites. Styles are in panel.css.
export const suggestHTML = `<details class="sg"><summary>Got a suggestion?</summary>
<form><label for="sg-text">A puzzle to add, a mistake to fix, or an idea for a new game</label>
<textarea id="sg-text" name="text" rows="3" minlength="3" maxlength="500" required></textarea>
<input class="sg-hp" name="site" tabindex="-1" autocomplete="off" aria-hidden="true">
<button type="submit">Send</button>
<p class="sg-note" role="status">Please leave out names, emails, and other personal details. We cannot reply here.</p></form></details>`

export function wireSuggest(root, game, api = 'https://daily-le.com/api/suggest') {
  const form = root.querySelector('form'), note = root.querySelector('.sg-note'), button = root.querySelector('button')
  form.addEventListener('submit', async e => {
    e.preventDefault()
    button.disabled = true
    try {
      const res = await fetch(api, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ game, text: form.text.value, site: form.site.value }) })
      if (!res.ok) throw new Error(res.status)
      form.text.value = ''
      note.textContent = 'Thanks, it has been sent.'
    } catch {
      note.textContent = 'That did not go through. Please try again later.'
    }
    button.disabled = false
  })
}
