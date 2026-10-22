/*
# Admin Content Management Tables

1. Purpose
   Creates database tables so an admin account can update all content sections
   of the Kenyan Farmers & Exhibition website: events, programmes, livestock
   systems, partners, opportunities, youth opportunities, and form submissions.

2. New Tables
   - `events` — county exhibition events (title, date, time, venue, county, theme, status, confirmed)
   - `programmes` — structured programmes (slug, number, short_name, headline, tagline, description, image, accent_class, steps JSONB, key_points JSONB, cta fields JSONB, linked_programmes JSONB)
   - `livestock_systems` — livestock system pages (slug, name, short_name, image, tagline, overview, challenges JSONB, breeding, feeding, health, technology, business, markets, programmes JSONB)
   - `partners` — partner categories (name, role, pathway, icon_name)
   - `opportunities` — deal/opportunity listings (id_code, title, type, category, location, status, description, sample)
   - `youth_opportunities` — youth enterprise opportunity cards (title, description)
   - `form_submissions` — stores all form submissions from the website (slug, data JSONB)

3. Security
   - RLS enabled on ALL tables.
   - Public read access (anon + authenticated) on all content tables — the website is public.
   - Write access (INSERT, UPDATE, DELETE) restricted to `authenticated` only — admin must sign in.
   - `form_submissions`: INSERT open to anon (public visitors submit forms), but SELECT/UPDATE/DELETE only to authenticated (admin reviews them).
   - service_role granted all verbs for edge function use if needed.

4. Important Notes
   - No user_id columns needed — content is shared, not per-user. Admin role = any authenticated user.
   - All tables use gen_random_uuid() for primary keys.
   - JSONB columns store nested structures (steps, key_points, etc.) as they are in the code.
*/

-- ── EVENTS ──
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  date text NOT NULL,
  time text NOT NULL,
  venue text NOT NULL,
  county text NOT NULL,
  theme text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'Date announced',
  confirmed boolean NOT NULL DEFAULT false,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON events TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON events TO authenticated;

DROP POLICY IF EXISTS "public_read_events" ON events;
CREATE POLICY "public_read_events" ON events FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_events" ON events;
CREATE POLICY "auth_insert_events" ON events FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_events" ON events;
CREATE POLICY "auth_update_events" ON events FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_events" ON events;
CREATE POLICY "auth_delete_events" ON events FOR DELETE TO authenticated USING (true);

-- ── PROGRAMMES ──
CREATE TABLE IF NOT EXISTS programmes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  number text NOT NULL DEFAULT '',
  short_name text NOT NULL DEFAULT '',
  headline text NOT NULL DEFAULT '',
  tagline text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  image text NOT NULL DEFAULT '',
  accent_class text NOT NULL DEFAULT 'forest',
  icon_name text NOT NULL DEFAULT 'BookOpenCheck',
  steps jsonb NOT NULL DEFAULT '[]'::jsonb,
  key_points jsonb NOT NULL DEFAULT '[]'::jsonb,
  cta_primary jsonb,
  cta_secondary jsonb,
  cta_tertiary jsonb,
  linked_programmes jsonb NOT NULL DEFAULT '[]'::jsonb,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE programmes ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON programmes TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON programmes TO authenticated;

DROP POLICY IF EXISTS "public_read_programmes" ON programmes;
CREATE POLICY "public_read_programmes" ON programmes FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_programmes" ON programmes;
CREATE POLICY "auth_insert_programmes" ON programmes FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_programmes" ON programmes;
CREATE POLICY "auth_update_programmes" ON programmes FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_programmes" ON programmes;
CREATE POLICY "auth_delete_programmes" ON programmes FOR DELETE TO authenticated USING (true);

-- ── LIVESTOCK SYSTEMS ──
CREATE TABLE IF NOT EXISTS livestock_systems (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  short_name text NOT NULL,
  image text NOT NULL DEFAULT '',
  icon_name text NOT NULL DEFAULT 'Milk',
  tagline text NOT NULL DEFAULT '',
  overview text NOT NULL DEFAULT '',
  challenges jsonb NOT NULL DEFAULT '[]'::jsonb,
  breeding text NOT NULL DEFAULT '',
  feeding text NOT NULL DEFAULT '',
  health text NOT NULL DEFAULT '',
  technology text NOT NULL DEFAULT '',
  business text NOT NULL DEFAULT '',
  markets text NOT NULL DEFAULT '',
  programmes jsonb NOT NULL DEFAULT '[]'::jsonb,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE livestock_systems ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON livestock_systems TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON livestock_systems TO authenticated;

DROP POLICY IF EXISTS "public_read_livestock_systems" ON livestock_systems;
CREATE POLICY "public_read_livestock_systems" ON livestock_systems FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_livestock_systems" ON livestock_systems;
CREATE POLICY "auth_insert_livestock_systems" ON livestock_systems FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_livestock_systems" ON livestock_systems;
CREATE POLICY "auth_update_livestock_systems" ON livestock_systems FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_livestock_systems" ON livestock_systems;
CREATE POLICY "auth_delete_livestock_systems" ON livestock_systems FOR DELETE TO authenticated USING (true);

-- ── PARTNERS ──
CREATE TABLE IF NOT EXISTS partners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL DEFAULT '',
  pathway text NOT NULL DEFAULT '',
  icon_name text NOT NULL DEFAULT 'Building2',
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE partners ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON partners TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON partners TO authenticated;

DROP POLICY IF EXISTS "public_read_partners" ON partners;
CREATE POLICY "public_read_partners" ON partners FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_partners" ON partners;
CREATE POLICY "auth_insert_partners" ON partners FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_partners" ON partners;
CREATE POLICY "auth_update_partners" ON partners FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_partners" ON partners;
CREATE POLICY "auth_delete_partners" ON partners FOR DELETE TO authenticated USING (true);

-- ── OPPORTUNITIES ──
CREATE TABLE IF NOT EXISTS opportunities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  id_code text NOT NULL DEFAULT '',
  title text NOT NULL,
  type text NOT NULL DEFAULT 'need',
  category text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'Introduction',
  description text NOT NULL DEFAULT '',
  sample boolean NOT NULL DEFAULT true,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON opportunities TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON opportunities TO authenticated;

DROP POLICY IF EXISTS "public_read_opportunities" ON opportunities;
CREATE POLICY "public_read_opportunities" ON opportunities FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_opportunities" ON opportunities;
CREATE POLICY "auth_insert_opportunities" ON opportunities FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_opportunities" ON opportunities;
CREATE POLICY "auth_update_opportunities" ON opportunities FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_opportunities" ON opportunities;
CREATE POLICY "auth_delete_opportunities" ON opportunities FOR DELETE TO authenticated USING (true);

-- ── YOUTH OPPORTUNITIES ──
CREATE TABLE IF NOT EXISTS youth_opportunities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE youth_opportunities ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON youth_opportunities TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON youth_opportunities TO authenticated;

DROP POLICY IF EXISTS "public_read_youth_opportunities" ON youth_opportunities;
CREATE POLICY "public_read_youth_opportunities" ON youth_opportunities FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_youth_opportunities" ON youth_opportunities;
CREATE POLICY "auth_insert_youth_opportunities" ON youth_opportunities FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_youth_opportunities" ON youth_opportunities;
CREATE POLICY "auth_update_youth_opportunities" ON youth_opportunities FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_youth_opportunities" ON youth_opportunities;
CREATE POLICY "auth_delete_youth_opportunities" ON youth_opportunities FOR DELETE TO authenticated USING (true);

-- ── FORM SUBMISSIONS ──
CREATE TABLE IF NOT EXISTS form_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  form_slug text NOT NULL,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  reviewed boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE form_submissions ENABLE ROW LEVEL SECURITY;
GRANT INSERT ON form_submissions TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON form_submissions TO authenticated;

DROP POLICY IF EXISTS "public_submit_form" ON form_submissions;
CREATE POLICY "public_submit_form" ON form_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_read_submissions" ON form_submissions;
CREATE POLICY "auth_read_submissions" ON form_submissions FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "auth_update_submissions" ON form_submissions;
CREATE POLICY "auth_update_submissions" ON form_submissions FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_submissions" ON form_submissions;
CREATE POLICY "auth_delete_submissions" ON form_submissions FOR DELETE TO authenticated USING (true);

-- ── GRANT service_role for edge functions if needed ──
GRANT SELECT, INSERT, UPDATE, DELETE ON events, programmes, livestock_systems, partners, opportunities, youth_opportunities, form_submissions TO service_role;