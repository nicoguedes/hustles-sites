-- Banco D1 do diário do motorista (custokm-diario)
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,            -- "sub" do Google
  email TEXT NOT NULL,
  name TEXT,
  picture TEXT,
  created_at INTEGER NOT NULL,
  last_login_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,            -- 32 bytes aleatórios (hex)
  user_id TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
CREATE TABLE IF NOT EXISTS entries (
  user_id TEXT NOT NULL,
  day TEXT NOT NULL,              -- AAAA-MM-DD
  data TEXT NOT NULL,             -- JSON: faturamento por app, km, horas, gastos
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, day)
);
CREATE TABLE IF NOT EXISTS settings (
  user_id TEXT PRIMARY KEY,
  data TEXT NOT NULL,             -- JSON: metas
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  type TEXT NOT NULL,             -- signup, login, entry, diario_view, login_click, account_deleted
  user_id TEXT,
  day TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_events_type_day ON events(type, day);
