-- Shelf: a small read-later API.
CREATE TABLE bookmarks (
  id INTEGER PRIMARY KEY,
  url TEXT NOT NULL UNIQUE,
  title TEXT,
  status INTEGER,
  created_at INTEGER NOT NULL,
  checked_at INTEGER NOT NULL DEFAULT 0
);
-- The cron picks the least recently checked bookmarks.
CREATE INDEX bookmarks_checked ON bookmarks (checked_at);

CREATE TABLE tags (
  tag TEXT NOT NULL,
  bookmark_id INTEGER NOT NULL,
  PRIMARY KEY (tag, bookmark_id)
) WITHOUT ROWID;

-- Probe tables. Only the token-gated /lab routes touch them.
CREATE TABLE lab_rows (id INTEGER PRIMARY KEY, v INTEGER NOT NULL);
CREATE TABLE lab_indexed (id INTEGER PRIMARY KEY, v INTEGER NOT NULL);
CREATE INDEX lab_indexed_v ON lab_indexed (v);
