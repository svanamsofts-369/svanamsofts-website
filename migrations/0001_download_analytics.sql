CREATE TABLE IF NOT EXISTS download_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  app_id TEXT NOT NULL,
  version TEXT NOT NULL,
  source TEXT NOT NULL CHECK (source IN ('home', 'downloads', 'product')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_download_events_created_at
  ON download_events (created_at);

CREATE INDEX IF NOT EXISTS idx_download_events_app_version
  ON download_events (app_id, version);
