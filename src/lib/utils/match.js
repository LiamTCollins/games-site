// Two names for the same answer. Either one is accepted.
const SAME = [
  ['Uncertainty Principle', 'Heisenberg Uncertainty Principle'],
  ['Bernoulli Effect', "Bernoulli's Principle"],
  ['Mandarin', 'Mandarin Chinese'],
  ['Tagalog', 'Filipino']
]

const norm = s => s.toLowerCase().replace(/[^a-z]/g, '')

export function isMatch(guess, answer) {
  const g = norm(guess), a = norm(answer)
  return g === a || SAME.some(pair => pair.some(x => norm(x) === g) && pair.some(x => norm(x) === a))
}
