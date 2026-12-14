-- ============================================================================
-- Pair Cents Initial Seed Data (Family ID: FAM-5284)
-- ============================================================================

INSERT INTO families (family_id, parent_pin)
VALUES ('FAM-5284', '1234')
ON CONFLICT (family_id) DO NOTHING;

INSERT INTO parents (id, family_id, name, avatar, role) VALUES
  ('p_mama', 'FAM-5284', 'ママ', '👩', '母'),
  ('p_papa', 'FAM-5284', 'パパ', '👨', '父')
ON CONFLICT (id) DO NOTHING;

INSERT INTO children (id, family_id, name, grade, app_tier, avatar, species, guard_mode, monthly_budget, balance, points, level, xp, streak_days, gacha_tickets) VALUES
  ('child_haru', 'FAM-5284', 'ハル', '小2', 'junior', '🐶', 'shiba', 'strict', 1500, 980, 180, 2, 65, 14, 5),
  ('child_yui',  'FAM-5284', 'ユイ', '小5', 'room',   '🏡', 'shiba', 'watch',  3500, 2480, 120, 1, 0, 6, 3)
ON CONFLICT (id) DO NOTHING;

INSERT INTO transactions (id, family_id, child_id, type, category, amount, method, note, tx_date) VALUES
  ('th1', 'FAM-5284', 'child_haru', 'income',  'おこづかい',     1500, '現金',     '11月のおこづかい', '2026-11-01'),
  ('th2', 'FAM-5284', 'child_haru', 'expense', 'お菓子',          220, '現金',     'グミとクッキー',   '2026-11-09'),
  ('th3', 'FAM-5284', 'child_haru', 'expense', '文房具',          300, '現金',     'カラーペン',       '2026-11-18'),
  ('ty1', 'FAM-5284', 'child_yui',  'income',  'お小遣い・臨時', 3500, '現金',     '11月のおこづかい', '2026-11-01'),
  ('ty2', 'FAM-5284', 'child_yui',  'expense', 'スイーツ・カフェ',240, '現金',     '放課後のタピオカ', '2026-11-08'),
  ('ty3', 'FAM-5284', 'child_yui',  'expense', '推し活・グッズ',  480, '現金',     '推しアクキー',     '2026-11-14'),
  ('ty4', 'FAM-5284', 'child_yui',  'expense', '文具・雑貨',      300, 'ICカード', 'カラーペン2本',    '2026-11-21')
ON CONFLICT (id) DO NOTHING;

INSERT INTO chores (id, family_id, child_id, title, reward, unit, status, approved_by) VALUES
  ('ch_h1', 'FAM-5284', 'child_haru', '部屋のかたづけ',         80,  'pt',  'pending',   NULL),
  ('ch_h2', 'FAM-5284', 'child_haru', 'お皿あらい',             50,  'pt',  'available', NULL),
  ('ch_h3', 'FAM-5284', 'child_haru', '宿題を19時までに終える', 50,  'yen', 'approved',  'ママ'),
  ('ch_y1', 'FAM-5284', 'child_yui',  'お部屋のかたづけ',       100, 'yen', 'pending',   NULL),
  ('ch_y2', 'FAM-5284', 'child_yui',  'お風呂そうじ',           80,  'pt',  'available', NULL),
  ('ch_y3', 'FAM-5284', 'child_yui',  '洗濯物をたたむ',         50,  'yen', 'approved',  'パパ')
ON CONFLICT (id) DO NOTHING;
