// Counts of how players did, per game and per day. Nothing about the player is
// stored: a row says "this many people solved Capitdle #722 in 2 guesses".
// Day 0 holds the all-time total for a game.
export const GAMES = new Set(['reaction', 'blindtap', 'whodunit', 'sportle', 'physicsle', 'datele', 'languagle', 'statele', 'elemently', 'capitdle', 'distantle', 'more-or-less', 'popdle', 'quotedle'])
const EPOCH = Date.UTC(2025, 0, 1)

export const puzzleNumber = (now = Date.now()) => Math.floor((now - EPOCH) / 86400000) + 1

// Popdle and Quotedle follow the player's own date, so allow a day either side.
export const validGameDay = (game, day, now) => GAMES.has(game) && Number.isInteger(day) && Math.abs(day - puzzleNumber(now)) <= 1
export const readableDay = (game, day, now) => GAMES.has(game) && Number.isInteger(day) && day >= 1 && day <= puzzleNumber(now) + 1
export const validBucket = b => Number.isInteger(b) && b >= 1 && b <= 9

export async function addResult(db, game, day, bucket) {
  const add = db.prepare('INSERT INTO results (game, day, bucket, n) VALUES (?1, ?2, ?3, 1) ON CONFLICT (game, day, bucket) DO UPDATE SET n = n + 1')
  await db.batch([add.bind(game, day, bucket), add.bind(game, 0, bucket)])
}

export async function readResults(db, game, day) {
  const { results } = await db.prepare('SELECT day, bucket, n FROM results WHERE game = ?1 AND day IN (0, ?2)').bind(game, day).all()
  const today = Array(9).fill(0), all = Array(9).fill(0)
  for (const r of results) (r.day === 0 ? all : today)[r.bucket - 1] = r.n
  return { today, all }
}
