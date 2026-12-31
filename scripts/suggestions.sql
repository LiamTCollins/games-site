-- Messages from the suggestion box on all three sites, in the D1 database `daily-results`.
CREATE TABLE IF NOT EXISTS suggestions (id INTEGER PRIMARY KEY, created INTEGER NOT NULL, game TEXT NOT NULL, text TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS suggestions_created ON suggestions (created);
