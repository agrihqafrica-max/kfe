/*
# Lock down public content writes and restrict admin access

1. Purpose
- Prevent anonymous visitors from changing public website content.
- Replace the previous any-authenticated-user write model with an explicit administrator allowlist.
- Preserve public reads and public form submission while keeping submissions and content management private.

2. New table
- `site_admins`
- `user_id`: the Supabase Auth user allowed to manage website content.
- `created_at`: when administrator access was granted.
- The existing KFE account is seeded as an administrator.

3. Modified access
- Public content tables remain readable by `anon` and `authenticated`.
- Anonymous roles can no longer insert, update, or delete content, profile, events, galleries, or submissions.
- Authenticated users can manage content only when their user ID exists in `site_admins`.
- Anonymous visitors can insert form submissions only; only administrators can read, update, or delete them.
- Storage remains publicly readable, but only administrators can upload, replace, or delete images.

4. Security changes
- Revokes inherited broad grants from `anon` and replaces them with least-privilege grants.
- Replaces broad authenticated write policies with administrator membership checks.
- Enables RLS on `site_admins` and exposes only an administrator's own membership row to authenticated users.

5. Important notes
- No website content is deleted.
- The current KFE administrator account is retained.
- Future administrators must be added through a trusted database or operator workflow; creating a normal account alone does not grant admin access.
*/

CREATE TABLE IF NOT EXISTS site_admins (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE site_admins ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON site_admins FROM anon;
GRANT SELECT ON site_admins TO authenticated;

DROP POLICY IF EXISTS "admins_read_own_membership" ON site_admins;
CREATE POLICY "admins_read_own_membership" ON site_admins FOR SELECT TO authenticated USING (user_id = auth.uid());

INSERT INTO site_admins (user_id)
VALUES ('32e57b72-4503-40ab-a8f9-2b371cc12e82')
ON CONFLICT (user_id) DO NOTHING;

REVOKE INSERT, UPDATE, DELETE ON events, programmes, livestock_systems, partners, opportunities, youth_opportunities, event_gallery, site_profile FROM anon;
REVOKE SELECT, INSERT, UPDATE, DELETE ON form_submissions FROM anon;
GRANT SELECT ON events, programmes, livestock_systems, partners, opportunities, youth_opportunities, event_gallery, site_profile TO anon;
GRANT INSERT ON form_submissions TO anon;

DROP POLICY IF EXISTS "auth_insert_events" ON events;
CREATE POLICY "admin_insert_events" ON events FOR INSERT TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_update_events" ON events;
CREATE POLICY "admin_update_events" ON events FOR UPDATE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid())) WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_delete_events" ON events;
CREATE POLICY "admin_delete_events" ON events FOR DELETE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "auth_insert_programmes" ON programmes;
CREATE POLICY "admin_insert_programmes" ON programmes FOR INSERT TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_update_programmes" ON programmes;
CREATE POLICY "admin_update_programmes" ON programmes FOR UPDATE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid())) WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_delete_programmes" ON programmes;
CREATE POLICY "admin_delete_programmes" ON programmes FOR DELETE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "auth_insert_livestock_systems" ON livestock_systems;
CREATE POLICY "admin_insert_livestock_systems" ON livestock_systems FOR INSERT TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_update_livestock_systems" ON livestock_systems;
CREATE POLICY "admin_update_livestock_systems" ON livestock_systems FOR UPDATE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid())) WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_delete_livestock_systems" ON livestock_systems;
CREATE POLICY "admin_delete_livestock_systems" ON livestock_systems FOR DELETE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "auth_insert_partners" ON partners;
CREATE POLICY "admin_insert_partners" ON partners FOR INSERT TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_update_partners" ON partners;
CREATE POLICY "admin_update_partners" ON partners FOR UPDATE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid())) WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_delete_partners" ON partners;
CREATE POLICY "admin_delete_partners" ON partners FOR DELETE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "auth_insert_opportunities" ON opportunities;
CREATE POLICY "admin_insert_opportunities" ON opportunities FOR INSERT TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_update_opportunities" ON opportunities;
CREATE POLICY "admin_update_opportunities" ON opportunities FOR UPDATE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid())) WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_delete_opportunities" ON opportunities;
CREATE POLICY "admin_delete_opportunities" ON opportunities FOR DELETE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "auth_insert_youth_opportunities" ON youth_opportunities;
CREATE POLICY "admin_insert_youth_opportunities" ON youth_opportunities FOR INSERT TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_update_youth_opportunities" ON youth_opportunities;
CREATE POLICY "admin_update_youth_opportunities" ON youth_opportunities FOR UPDATE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid())) WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_delete_youth_opportunities" ON youth_opportunities;
CREATE POLICY "admin_delete_youth_opportunities" ON youth_opportunities FOR DELETE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "auth_insert_event_gallery" ON event_gallery;
CREATE POLICY "admin_insert_event_gallery" ON event_gallery FOR INSERT TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_update_event_gallery" ON event_gallery;
CREATE POLICY "admin_update_event_gallery" ON event_gallery FOR UPDATE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid())) WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_delete_event_gallery" ON event_gallery;
CREATE POLICY "admin_delete_event_gallery" ON event_gallery FOR DELETE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "auth_read_submissions" ON form_submissions;
CREATE POLICY "admin_read_submissions" ON form_submissions FOR SELECT TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_update_submissions" ON form_submissions;
CREATE POLICY "admin_update_submissions" ON form_submissions FOR UPDATE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid())) WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_delete_submissions" ON form_submissions;
CREATE POLICY "admin_delete_submissions" ON form_submissions FOR DELETE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_insert_site_profile" ON site_profile;
CREATE POLICY "admin_insert_site_profile" ON site_profile FOR INSERT TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "admin_update_site_profile" ON site_profile;
CREATE POLICY "admin_update_site_profile" ON site_profile FOR UPDATE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid())) WITH CHECK (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "admin_delete_site_profile" ON site_profile;
CREATE POLICY "admin_delete_site_profile" ON site_profile FOR DELETE TO authenticated USING (EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "auth_upload_event_images" ON storage.objects;
CREATE POLICY "admin_upload_event_images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'event-images' AND EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_update_event_images" ON storage.objects;
CREATE POLICY "admin_update_event_images" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'event-images' AND EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid())) WITH CHECK (bucket_id = 'event-images' AND EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
DROP POLICY IF EXISTS "auth_delete_event_images" ON storage.objects;
CREATE POLICY "admin_delete_event_images" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'event-images' AND EXISTS (SELECT 1 FROM site_admins WHERE user_id = auth.uid()));
