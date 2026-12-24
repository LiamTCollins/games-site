// Friend groups: a name, some nicknames, and the daily results of the people in them.
// Tables are in scripts/groups.sql. Results are only kept for people who are in a group,
// and for KEEP_DAYS.
import { puzzleNumber, validBucket, validGameDay } from './results.js'

export const MAX_MEMBERS = 30
export const MAX_GROUPS = 10
export const KEEP_DAYS = 30
const NEW_GROUPS_PER_DAY = 2000 // a brake on scripts
const POINTS = 'CASE WHEN s.bucket = 9 THEN 1 ELSE 11 - s.bucket END'

// Problems the player can do something about. The message is shown to them.
export class GroupError extends Error {
  constructor(message, status = 400) { super(message); this.status = status }
}

export async function playerId(token) {
  if (typeof token !== 'string' || !/^[\w-]{20,64}$/.test(token)) return null
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token))
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('')
}

// One line of ordinary text: no control, invisible or direction-changing characters.
export function cleanName(raw, max) {
  const s = typeof raw === 'string' ? raw.normalize('NFC').replace(/[\p{C}\p{Zl}\p{Zp}]/gu, '').replace(/\s+/g, ' ').trim() : ''
  return s && [...s].length <= max ? s : null
}
const nickOf = raw => { const n = cleanName(raw, 20); if (!n) throw new GroupError('Pick a nickname of up to 20 characters.'); return n }
export const validId = id => typeof id === 'string' && /^[a-z2-9]{10}$/.test(id)

const LETTERS = 'abcdefghijkmnpqrstuvwxyz23456789' // 32, without l, o, 0 and 1
const newId = () => [...crypto.getRandomValues(new Uint8Array(10))].map(b => LETTERS[b % 32]).join('')

// Monday of the week a puzzle belongs to. Puzzle 1 was a Wednesday.
export const weekStart = day => day - ((day + 1) % 7)

const publicId = player => player.slice(0, 12)

export async function groupInfo(db, id) {
  if (!validId(id)) return null
  return db.prepare('SELECT g.id, g.name, (SELECT COUNT(*) FROM group_members m WHERE m.group_id = g.id) AS members FROM friend_groups g WHERE g.id = ?1').bind(id).first()
}

export async function createGroup(db, player, rawName, rawNick, now = Date.now()) {
  const name = cleanName(rawName, 30)
  if (!name) throw new GroupError('Give the group a name of up to 30 characters.')
  const nick = nickOf(rawNick)
  await checkRoom(db, player)
  const { n } = await db.prepare('SELECT COUNT(*) AS n FROM friend_groups WHERE created > ?1').bind(now - 86400000).first()
  if (n >= NEW_GROUPS_PER_DAY) throw new GroupError('Too many new groups today. Please try again tomorrow.', 429)
  const id = newId()
  await db.batch([
    db.prepare('INSERT INTO friend_groups (id, name, created) VALUES (?1, ?2, ?3)').bind(id, name, now),
    db.prepare('INSERT INTO group_members (group_id, player, nick, joined) VALUES (?1, ?2, ?3, ?4)').bind(id, player, nick, now)
  ])
  return id
}

async function checkRoom(db, player) {
  const { n } = await db.prepare('SELECT COUNT(*) AS n FROM group_members WHERE player = ?1').bind(player).first()
  if (n >= MAX_GROUPS) throw new GroupError(`You can be in ${MAX_GROUPS} groups at a time.`)
}

// Joins a group, or changes your nickname if you are already in it.
export async function joinGroup(db, player, id, rawNick, now = Date.now()) {
  const nick = nickOf(rawNick)
  if (!await groupInfo(db, id)) throw new GroupError('This group does not exist any more.', 404)
  const { results } = await db.prepare('SELECT player, nick FROM group_members WHERE group_id = ?1').bind(id).all()
  const same = a => a.toLocaleLowerCase('en')
  if (results.some(m => m.player !== player && same(m.nick) === same(nick))) throw new GroupError('Someone in this group already uses that name.')
  if (!results.some(m => m.player === player)) {
    if (results.length >= MAX_MEMBERS) throw new GroupError(`This group is full (${MAX_MEMBERS} people).`)
    await checkRoom(db, player)
  }
  await db.prepare('INSERT INTO group_members (group_id, player, nick, joined) VALUES (?1, ?2, ?3, ?4) ON CONFLICT (group_id, player) DO UPDATE SET nick = excluded.nick').bind(id, player, nick, now).run()
}

// Leaves a group. The last one out deletes it, and results go once someone is in no group.
async function drop(db, id, player) {
  await db.batch([
    db.prepare('DELETE FROM group_members WHERE group_id = ?1 AND player = ?2').bind(id, player),
    db.prepare('DELETE FROM friend_groups WHERE id = ?1 AND NOT EXISTS (SELECT 1 FROM group_members WHERE group_id = ?1)').bind(id),
    db.prepare('DELETE FROM group_scores WHERE player = ?1 AND NOT EXISTS (SELECT 1 FROM group_members WHERE player = ?1)').bind(player)
  ])
}
export const leaveGroup = (db, player, id) => drop(db, id, player)

// The person who has been in the group longest runs it.
const members = async (db, id) => (await db.prepare('SELECT player, nick FROM group_members WHERE group_id = ?1 ORDER BY joined, player').bind(id).all()).results

export async function removeMember(db, player, id, member) {
  const all = await members(db, id)
  if (all[0]?.player !== player) throw new GroupError('Only the person who runs the group can do that.', 403)
  const target = all.find(m => publicId(m.player) === member)
  if (target && target.player !== player) await drop(db, id, target.player)
}

// Saves finished games. The first result for a puzzle counts, so sending twice is harmless.
export async function addScores(db, player, list, now = Date.now()) {
  const today = puzzleNumber(now)
  const good = (Array.isArray(list) ? list.slice(0, 22) : []).filter(r => r && r.game !== 'popdle' && r.game !== 'quotedle' && validGameDay(r.game, r.day, now) && r.day <= today && validBucket(r.bucket))
  if (!good.length) return
  const add = db.prepare('INSERT OR IGNORE INTO group_scores (player, day, game, bucket) SELECT ?1, ?2, ?3, ?4 WHERE EXISTS (SELECT 1 FROM group_members WHERE player = ?1)')
  // A group's streak grows on each day that at least two of its people play.
  const streak = db.prepare(`UPDATE friend_groups SET streak = CASE WHEN streak_day = ?2 - 1 THEN streak + 1 ELSE 1 END, streak_day = ?2
    WHERE id IN (SELECT group_id FROM group_members WHERE player = ?1) AND streak_day < ?2
    AND (SELECT COUNT(DISTINCT s.player) FROM group_members m JOIN group_scores s ON s.player = m.player AND s.day = ?2 WHERE m.group_id = friend_groups.id) >= 2`)
  const days = [...new Set(good.map(r => r.day))].sort((a, b) => a - b)
  const old = db.prepare('DELETE FROM group_scores WHERE day < ?1').bind(today - KEEP_DAYS)
  await db.batch([old, ...good.map(r => add.bind(player, r.day, r.game, r.bucket)), ...days.map(d => streak.bind(player, d))])
}

// Your groups, with where you stand today.
export async function myGroups(db, player, now = Date.now()) {
  const { results } = await db.prepare(`SELECT g.id, g.name, m.player, COALESCE(SUM(${POINTS}), 0) AS points
    FROM group_members me JOIN friend_groups g ON g.id = me.group_id JOIN group_members m ON m.group_id = g.id
    LEFT JOIN group_scores s ON s.player = m.player AND s.day = ?2
    WHERE me.player = ?1 GROUP BY g.id, m.player ORDER BY me.joined, g.id`).bind(player, puzzleNumber(now)).all()
  const groups = new Map()
  for (const r of results) {
    if (!groups.has(r.id)) groups.set(r.id, { id: r.id, name: r.name, rows: [] })
    groups.get(r.id).rows.push(r)
  }
  return [...groups.values()].map(({ id, name, rows }) => {
    const mine = rows.find(r => r.player === player).points
    return { id, name, of: rows.length, played: rows.filter(r => r.points).length, points: mine, rank: mine ? 1 + rows.filter(r => r.points > mine).length : null }
  })
}

export async function board(db, id, player, now = Date.now()) {
  if (!validId(id)) return null
  const today = puzzleNumber(now), monday = weekStart(today)
  const g = await db.prepare('SELECT id, name, streak, streak_day FROM friend_groups WHERE id = ?1').bind(id).first()
  if (!g) return null
  const all = await members(db, id)
  const { results } = await db.prepare('SELECT s.player, s.day, s.game, s.bucket FROM group_members m JOIN group_scores s ON s.player = m.player WHERE m.group_id = ?1 AND s.day >= ?2').bind(id, monday - 7).all()
  const points = b => b === 9 ? 1 : 11 - b
  const people = all.map(m => {
    const p = { id: publicId(m.player), nick: m.nick, you: m.player === player, today: 0, week: 0, lastWeek: 0, games: {}, days: Array(7).fill(0) }
    for (const s of results) {
      if (s.player !== m.player) continue
      if (s.day < monday) { p.lastWeek += points(s.bucket); continue }
      p.week += points(s.bucket)
      if (s.day - monday < 7) p.days[s.day - monday] += points(s.bucket)
      if (s.day === today) { p.today += points(s.bucket); p.games[s.game] = s.bucket }
    }
    return p
  })
  const top = Math.max(0, ...people.map(p => p.lastWeek))
  return {
    id, name: g.name, day: today, weekday: today - monday, streak: g.streak_day >= today - 1 ? g.streak : 0,
    member: people.some(p => p.you), runs: all[0]?.player === player,
    lastWinners: top && people.filter(p => p.lastWeek).length > 1 ? people.filter(p => p.lastWeek === top).map(p => p.nick) : [],
    people: people.map(({ lastWeek, ...p }) => p)
  }
}
