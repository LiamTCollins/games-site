// The suggestion box. We keep the text, which game it came from, and the time. Nothing else.
import { GAMES } from './results.js'

export const MAX_LENGTH = 500
const PER_DAY = 300 // a brake on scripts
const DAY = 86400000

export function cleanText(raw) {
  if (typeof raw !== 'string') return null
  const s = raw.normalize('NFC').replace(/\r\n?/g, '\n').replace(/[^\P{C}\n]/gu, '').replace(/\n{3,}/g, '\n\n').trim()
  return s.length >= 3 && s.length <= MAX_LENGTH ? s : null
}

export async function addSuggestion(db, game, raw, now = Date.now()) {
  const text = cleanText(raw)
  if (!GAMES.has(game) || !text) return 'bad'
  const { n } = await db.prepare('SELECT COUNT(*) AS n FROM suggestions WHERE created > ?1').bind(now - DAY).first()
  if (n >= PER_DAY) return 'full'
  await db.batch([
    db.prepare('INSERT INTO suggestions (created, game, text) VALUES (?1, ?2, ?3)').bind(now, game, text),
    db.prepare('DELETE FROM suggestions WHERE created < ?1').bind(now - 365 * DAY)
  ])
  return 'ok'
}
