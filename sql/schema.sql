-- ============================================================================
-- Pair Cents Family Ecosystem - PostgreSQL Schema (Supabase Ready)
-- Paste into Supabase Dashboard -> SQL Editor -> Run
-- ============================================================================

-- 1. Families
CREATE TABLE IF NOT EXISTS families (
  family_id   TEXT PRIMARY KEY,
  parent_pin  TEXT NOT NULL DEFAULT '1234',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Parents
CREATE TABLE IF NOT EXISTS parents (
  id          TEXT PRIMARY KEY,
  family_id   TEXT NOT NULL REFERENCES families(family_id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  avatar      TEXT DEFAULT '👩',
  role        TEXT DEFAULT '保護者',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Children (Unified across Parent, Upper-Grade Room, and Lower-Grade Junior)
CREATE TABLE IF NOT EXISTS children (
  id              TEXT PRIMARY KEY,
  family_id       TEXT NOT NULL REFERENCES families(family_id) ON DELETE CASCADE,
  name            TEXT NOT NULL,
  grade           TEXT NOT NULL DEFAULT '小5',
  app_tier        TEXT NOT NULL CHECK (app_tier IN ('junior', 'room')),
  avatar          TEXT DEFAULT '🏡',
  species         TEXT DEFAULT 'shiba',
  guard_mode      TEXT NOT NULL DEFAULT 'watch' CHECK (guard_mode IN ('strict', 'watch')),
  monthly_budget  INTEGER NOT NULL DEFAULT 2000,
  balance         INTEGER NOT NULL DEFAULT 0,
  points          INTEGER NOT NULL DEFAULT 0,
  level           INTEGER NOT NULL DEFAULT 1,
  xp              INTEGER NOT NULL DEFAULT 0,
  streak_days     INTEGER NOT NULL DEFAULT 0,
  gacha_tickets   INTEGER NOT NULL DEFAULT 0,
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Transactions (Shared Ledger)
CREATE TABLE IF NOT EXISTS transactions (
  id          TEXT PRIMARY KEY,
  family_id   TEXT NOT NULL REFERENCES families(family_id) ON DELETE CASCADE,
  child_id    TEXT NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  type        TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  category    TEXT NOT NULL,
  amount      INTEGER NOT NULL CHECK (amount >= 0),
  method      TEXT NOT NULL DEFAULT '現金',
  note        TEXT DEFAULT '',
  tx_date     DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Chores (Created/Approved by Parent, Requested by Child)
CREATE TABLE IF NOT EXISTS chores (
  id           TEXT PRIMARY KEY,
  family_id    TEXT NOT NULL REFERENCES families(family_id) ON DELETE CASCADE,
  child_id     TEXT NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  title        TEXT NOT NULL,
  reward       INTEGER NOT NULL CHECK (reward >= 0),
  unit         TEXT NOT NULL DEFAULT 'pt' CHECK (unit IN ('pt', 'yen')),
  status       TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'pending', 'approved')),
  approved_by  TEXT,
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Wishlists
CREATE TABLE IF NOT EXISTS wishlists (
  id            TEXT PRIMARY KEY,
  child_id      TEXT NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  title         TEXT NOT NULL,
  target_amount INTEGER NOT NULL CHECK (target_amount > 0),
  priority      INTEGER NOT NULL DEFAULT 1,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. App Snapshots (Instant JSON Sync Bridge used by js/db.js)
CREATE TABLE IF NOT EXISTS app_snapshots (
  family_id   TEXT NOT NULL,
  app_key     TEXT NOT NULL CHECK (app_key IN ('family', 'room', 'junior')),
  state_json  JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (family_id, app_key)
);

-- Indexes for fast family_id / child_id queries
CREATE INDEX IF NOT EXISTS idx_children_family ON children(family_id);
CREATE INDEX IF NOT EXISTS idx_transactions_child ON transactions(child_id, tx_date DESC);
CREATE INDEX IF NOT EXISTS idx_chores_child ON chores(child_id, status);

-- Enable Realtime on core sync tables (Supabase)
ALTER PUBLICATION supabase_realtime ADD TABLE app_snapshots;
ALTER PUBLICATION supabase_realtime ADD TABLE transactions;
ALTER PUBLICATION supabase_realtime ADD TABLE chores;

-- Demo RLS Policies (open for prototype; tighten with Supabase Auth before App Store release)
ALTER TABLE families ENABLE ROW LEVEL SECURITY;
ALTER TABLE parents ENABLE ROW LEVEL SECURITY;
ALTER TABLE children ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE chores ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE app_snapshots ENABLE ROW LEVEL SECURITY;

DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY['families','parents','children','transactions','chores','wishlists','app_snapshots']
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS "demo_all_%I" ON %I;', tbl, tbl);
    EXECUTE format('CREATE POLICY "demo_all_%I" ON %I FOR ALL USING (true) WITH CHECK (true);', tbl, tbl);
  END LOOP;
END $$;
