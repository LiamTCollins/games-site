-- Tables for friend groups, in the D1 database `daily-results`.
-- player is a SHA-256 of a random key that only the player's browser has.
CREATE TABLE IF NOT EXISTS friend_groups (id TEXT PRIMARY KEY, name TEXT NOT NULL, created INTEGER NOT NULL, streak INTEGER NOT NULL DEFAULT 0, streak_day INTEGER NOT NULL DEFAULT 0) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS friend_groups_created ON friend_groups (created);
CREATE TABLE IF NOT EXISTS group_members (group_id TEXT NOT NULL, player TEXT NOT NULL, nick TEXT NOT NULL, joined INTEGER NOT NULL, PRIMARY KEY (group_id, player)) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS group_members_player ON group_members (player);
CREATE TABLE IF NOT EXISTS group_scores (player TEXT NOT NULL, day INTEGER NOT NULL, game TEXT NOT NULL, bucket INTEGER NOT NULL, PRIMARY KEY (player, day, game)) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS group_scores_day ON group_scores (day);
