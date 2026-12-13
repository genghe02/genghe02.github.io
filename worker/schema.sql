-- Cloudflare D1 Schema for Cookie-Free City-Level Visitor Map
CREATE TABLE IF NOT EXISTS visitor_cities (
  grid_key TEXT PRIMARY KEY,
  lon REAL NOT NULL,
  lat REAL NOT NULL,
  country TEXT NOT NULL,
  visits INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS visitor_meta (
  k TEXT PRIMARY KEY,
  v TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS recent_sessions (
  sid TEXT PRIMARY KEY,
  seen_at INTEGER NOT NULL
);
